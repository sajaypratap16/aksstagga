import { createSupabaseServerClient } from "../../../lib/supabase/server";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Quietly accept the form if a basic bot honeypot was filled in.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const occasion = String(body.occasion || "").trim().slice(0, 120);
  const message = String(body.message || "").trim();
  const pieceSlugs = Array.isArray(body.pieceSlugs) ? body.pieceSlugs.filter((slug) => typeof slug === "string").slice(0, 30) : [];

  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 5 || message.length > 5000) {
    return Response.json({ error: "Please check your name, email and message." }, { status: 422 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return Response.json({ error: "The consultation form is not connected yet. Please email hello@aksstagga.com." }, { status: 503 });

  const { error } = await supabase.from("inquiries").insert({ name, email, occasion, message, piece_slugs: pieceSlugs });
  if (error) {
    console.error("Contact inquiry insert failed:", error.message);
    return Response.json({ error: "We could not save your note just now. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true }, { status: 201 });
}
