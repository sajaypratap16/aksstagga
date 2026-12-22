import { getSiteAdmin } from "../../../../../lib/supabase/auth";

export async function PATCH(request, { params }) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return Response.json({ error: "Cross-origin request blocked." }, { status: 403 });
  const { id } = await params;
  const { supabase, user } = await getSiteAdmin();
  if (!supabase) return Response.json({ error: "Supabase is not configured." }, { status: 503 });
  if (!user) return Response.json({ error: "Admin access required." }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  if (!["new", "contacted", "closed"].includes(body.status)) return Response.json({ error: "Invalid inquiry status." }, { status: 422 });
  const { data, error } = await supabase.from("inquiries").update({ status: body.status }).eq("id", id).select("id,status").maybeSingle();
  if (error) return Response.json({ error: "Could not update inquiry." }, { status: 422 });
  if (!data) return Response.json({ error: "Inquiry not found." }, { status: 404 });
  return Response.json({ data }, { headers: { "Cache-Control": "private, no-store" } });
}
