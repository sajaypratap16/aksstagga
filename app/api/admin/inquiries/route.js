import { getSiteAdmin } from "../../../../lib/supabase/auth";

export async function GET(request) {
  const { supabase, user } = await getSiteAdmin();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });
  if (!user) return Response.json({ error: "Admin access required." }, { status: 401 });
  const { data, error } = await supabase.from("inquiries").select("id,name,email,occasion,message,piece_slugs,status,created_at").order("created_at", { ascending: false }).limit(250);
  if (error) return Response.json({ error: "Could not load inquiries." }, { status: 500 });
  return Response.json({ data }, { headers: { "Cache-Control": "private, no-store" } });
}
