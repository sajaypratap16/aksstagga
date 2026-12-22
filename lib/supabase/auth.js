import "server-only";
import { createSupabaseServerClient } from "./server";

export async function getSiteAdmin() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { supabase: null, user: null };

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || user?.app_metadata?.role !== "admin") return { supabase, user: null };
  return { supabase, user };
}
