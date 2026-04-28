import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

const DEFAULT_SUPABASE_URL = "https://pfhmxiscodgkepxbavpv.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_s4gfs3P8S4QYb-4QzzX8ag_315BMHih";

export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }

  if (!browserClient) {
    browserClient = createClient(url, key);
  }

  return browserClient;
}
