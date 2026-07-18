import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { appEnv } from "./env";

let supabaseClient: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (!appEnv.analyticsEnabled) {
    return null;
  }

  if (!supabaseClient) {
    supabaseClient = createClient(
      appEnv.supabaseUrl,
      appEnv.supabaseServiceRoleKey,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );
  }

  return supabaseClient;
}
