"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type RedeemState = { error?: string };

export async function redeemCode(_prev: RedeemState, formData: FormData): Promise<RedeemState> {
  const code = String(formData.get("code") ?? "").trim();
  if (code.replace(/[^A-Za-z0-9]/g, "").length < 8) return { error: "Enter the full code from the back of your card." };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("redeem_code", { p_code: code });
  if (error) return { error: error.message || "We couldn't redeem that code." };

  redirect(`/collectors/dashboard?revealed=${data}`);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/collectors");
}
