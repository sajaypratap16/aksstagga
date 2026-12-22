import { getSiteAdmin } from "../../../../lib/supabase/auth";

const allowed = ["house_name", "contact_email", "atelier_location", "instagram_handle"];

async function authorize(request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return { response: Response.json({ error: "Cross-origin request blocked." }, { status: 403 }) };
  const { supabase, user } = await getSiteAdmin();
  if (!supabase) return { response: Response.json({ error: "Supabase is not configured." }, { status: 503 }) };
  if (!user) return { response: Response.json({ error: "Admin access required." }, { status: 401 }) };
  return { supabase };
}

export async function GET(request) {
  const access = await authorize(request);
  if (access.response) return access.response;
  const { data, error } = await access.supabase.from("site_settings").select("setting_key,value");
  if (error) return Response.json({ error: "Could not load studio settings." }, { status: 500 });
  return Response.json({ data: Object.fromEntries((data || []).map((row) => [row.setting_key, row.value])) }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(request) {
  const access = await authorize(request);
  if (access.response) return access.response;
  let input;
  try { input = await request.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const rows = Object.entries(input || {}).filter(([key, value]) => allowed.includes(key) && typeof value === "string").map(([setting_key, value]) => ({ setting_key, value: { value: value.trim().slice(0, 254) }, is_public: true }));
  if (!rows.length) return Response.json({ error: "No editable settings were provided." }, { status: 422 });
  const { error } = await access.supabase.from("site_settings").upsert(rows, { onConflict: "setting_key" });
  if (error) return Response.json({ error: "Could not save studio settings." }, { status: 422 });
  return Response.json({ data: Object.fromEntries(rows.map((row) => [row.setting_key, row.value.value])) }, { headers: { "Cache-Control": "private, no-store" } });
}
