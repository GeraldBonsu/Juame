-- Juamé — initial schema
-- Waitlist, the 100 Equinox artworks, single-use claim codes, collectors.

create extension if not exists pgcrypto with schema extensions;

-- ─── Waitlist ──────────────────────────────────────────────────────────────
create table if not exists public.waitlist (
  id          bigint generated always as identity primary key,
  email       text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source      text default 'website',
  created_at  timestamptz not null default now()
);

alter table public.waitlist enable row level security;

drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist"
  on public.waitlist for insert
  to anon, authenticated
  with check (true);
-- No select policy: the list is only readable with the service role.

-- ─── Collectors ────────────────────────────────────────────────────────────
create table if not exists public.collectors (
  user_id        uuid primary key references auth.users (id) on delete cascade,
  member_number  int generated always as identity unique,
  founding       boolean not null default true,
  created_at     timestamptz not null default now()
);

alter table public.collectors enable row level security;

drop policy if exists "Collectors read their own record" on public.collectors;
create policy "Collectors read their own record"
  on public.collectors for select
  to authenticated
  using (user_id = auth.uid());

-- ─── Artworks (one per edition, 1–100) ─────────────────────────────────────
create table if not exists public.artworks (
  edition     int primary key check (edition between 1 and 100),
  collection  text not null default '001',
  title       text not null,
  story       text,
  location    text default 'Guangzhou, China',
  image_url   text,
  owner_id    uuid references auth.users (id) on delete set null,
  claimed_at  timestamptz
);

alter table public.artworks enable row level security;

drop policy if exists "Owners read their artworks" on public.artworks;
create policy "Owners read their artworks"
  on public.artworks for select
  to authenticated
  using (owner_id = auth.uid());

-- ─── Claim codes (hashed; never readable by clients) ───────────────────────
create table if not exists public.claim_codes (
  code_hash    text primary key,
  edition      int not null unique references public.artworks (edition),
  redeemed_by  uuid references auth.users (id),
  redeemed_at  timestamptz
);

alter table public.claim_codes enable row level security;
-- No policies → no client access at all.

-- ─── Public count of claimed editions (no personal data) ───────────────────
create or replace function public.claimed_count()
returns int
language sql
security definer
set search_path = public
stable
as $$
  select count(*)::int from public.artworks where owner_id is not null;
$$;

grant execute on function public.claimed_count() to anon, authenticated;

-- ─── Redeem a private claim code ───────────────────────────────────────────
-- Normalises the code, hashes it, and atomically assigns the edition to the
-- caller. Raises a readable error when the code is invalid or already used.
create or replace function public.redeem_code(p_code text)
returns int
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_uid     uuid := auth.uid();
  v_hash    text;
  v_edition int;
begin
  if v_uid is null then
    raise exception 'You need to be signed in to redeem a code.' using errcode = '28000';
  end if;

  v_hash := encode(extensions.digest(upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')), 'sha256'), 'hex');

  update public.claim_codes
     set redeemed_by = v_uid,
         redeemed_at = now()
   where code_hash = v_hash
     and redeemed_by is null
  returning edition into v_edition;

  if v_edition is null then
    if exists (select 1 from public.claim_codes where code_hash = v_hash) then
      raise exception 'This code has already been redeemed.' using errcode = 'P0001';
    end if;
    raise exception 'We could not find that code. Check it and try again.' using errcode = 'P0002';
  end if;

  update public.artworks
     set owner_id = v_uid,
         claimed_at = now()
   where edition = v_edition;

  insert into public.collectors (user_id) values (v_uid)
  on conflict (user_id) do nothing;

  return v_edition;
end;
$$;

revoke all on function public.redeem_code(text) from public, anon;
grant execute on function public.redeem_code(text) to authenticated;

-- ─── Table privileges (RLS policies above still decide which rows) ─────────
grant usage on schema public to anon, authenticated, service_role;
grant insert on public.waitlist to anon, authenticated;
grant select on public.collectors to authenticated;
grant select on public.artworks to authenticated;
grant all on public.waitlist, public.collectors, public.artworks, public.claim_codes to service_role;

-- ─── Seed the 100 Equinox artworks (placeholder titles until the Guangzhou
--     photographs are added) ─────────────────────────────────────────────────
insert into public.artworks (edition, title, story, image_url)
select
  n,
  (array[
    'Harmony in Contrast', 'Morning on Shamian', 'The Pearl at Dusk', 'Between Two Tides',
    'Lanterns, Unlit', 'Stillness in Motion', 'The Weaver''s Hour', 'Grain of the City',
    'Ivory and Ink', 'Quiet Crossing'
  ])[1 + ((n - 1) % 10)] || case when n > 10 then ' ' || to_char((n - 1) / 10 + 1, 'FMRN') else '' end,
  'One of 100 original perspectives captured in Guangzhou while bringing the Equinox to life.',
  null
from generate_series(1, 100) as n
on conflict (edition) do nothing;
