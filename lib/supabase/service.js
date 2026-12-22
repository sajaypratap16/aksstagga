import "server-only";
import { createClient } from "@supabase/supabase-js";

let serviceClient;

export function createSupabaseServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;

  serviceClient ??= createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return serviceClient;
}

export async function createSignedMediaUrls(paths, expiresIn = 600) {
  const uniquePaths = [...new Set((paths || []).filter((path) => typeof path === "string" && path.length > 0))];
  if (uniquePaths.length === 0) return {};
  const client = createSupabaseServiceClient();
  if (!client) return {};

  const { data, error } = await client.storage.from("private-site-media").createSignedUrls(uniquePaths, expiresIn);
  if (error) throw new Error(`Unable to sign private media URLs: ${error.message}`);
  return Object.fromEntries((data || []).filter((entry) => entry.signedUrl).map((entry) => [entry.path, entry.signedUrl]));
}
