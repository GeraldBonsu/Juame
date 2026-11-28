// Generates the 100 private claim codes for Collection 001 — Equinox.
//
//   node --env-file=.env.local scripts/generate-codes.mjs
//
// Writes the plaintext codes to claim-codes-001.csv (gitignored — this is the
// file you send to the card printer) and stores only SHA-256 hashes in
// Supabase. Refuses to run if codes already exist, so it can't overwrite cards
// that have been printed.

import { createHash, randomInt } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (e.g. in .env.local).");
  process.exit(1);
}

const OUT = "claim-codes-001.csv";
if (existsSync(OUT)) {
  console.error(`${OUT} already exists. Move it somewhere safe before generating again.`);
  process.exit(1);
}

const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

const existing = await fetch(`${url}/rest/v1/claim_codes?select=edition&limit=1`, { headers }).then((r) => r.json());
if (Array.isArray(existing) && existing.length > 0) {
  console.error("Claim codes already exist in Supabase. Aborting so printed cards stay valid.");
  process.exit(1);
}

// No 0/O/1/I/L to keep codes easy to read off a card.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const block = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
const normalise = (code) => code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
const hash = (code) => createHash("sha256").update(normalise(code)).digest("hex");

const seen = new Set();
const rows = [];
for (let edition = 1; edition <= 100; edition++) {
  let code;
  do code = `JUAME-${block()}-${block()}-${block()}`;
  while (seen.has(code));
  seen.add(code);
  rows.push({ edition, code });
}

const res = await fetch(`${url}/rest/v1/claim_codes`, {
  method: "POST",
  headers: { ...headers, Prefer: "return=minimal" },
  body: JSON.stringify(rows.map(({ edition, code }) => ({ edition, code_hash: hash(code) }))),
});
if (!res.ok) {
  console.error("Supabase insert failed:", res.status, await res.text());
  process.exit(1);
}

writeFileSync(OUT, "edition,code\n" + rows.map((r) => `${String(r.edition).padStart(3, "0")},${r.code}`).join("\n") + "\n");
console.log(`Stored 100 hashed codes in Supabase and wrote ${OUT}.`);
