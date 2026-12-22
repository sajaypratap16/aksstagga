import { getSiteAdmin } from "../../../../../lib/supabase/auth";
import { createSignedMediaUrls } from "../../../../../lib/supabase/service";

const resources = {
  categories: { table: "categories", fields: ["name", "descriptor", "intro", "image_path", "sort_order", "published"] },
  collections: { table: "collections", fields: ["name", "note", "category", "image_path", "sort_order", "published"] },
  pieces: { table: "pieces", fields: ["name", "collection_slug", "category_slug", "kind", "reference_code", "image_path", "gallery_paths", "description", "details", "sort_order", "published"] },
  journal: { table: "journal_entries", fields: ["title", "category", "summary", "content", "image_path", "published_at", "sort_order", "published"] },
  sections: { table: "homepage_sections", key: "section_key", fields: ["title", "content", "image_path", "sort_order", "published"] },
  spotlight: { table: "spotlight_looks", fields: ["person_name", "title", "caption", "image_path", "source_url", "permission_confirmed", "sort_order", "published"] },
};

async function authorize(request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return { response: Response.json({ error: "Cross-origin request blocked." }, { status: 403 }) };
  const { supabase, user } = await getSiteAdmin();
  if (!supabase) return { response: Response.json({ error: "Supabase is not configured." }, { status: 503 }) };
  if (!user) return { response: Response.json({ error: "Admin access required." }, { status: 401 }) };
  return { supabase };
}

export async function PATCH(request, { params }) {
  const { resource, slug } = await params;
  const definition = resources[resource];
  if (!definition) return Response.json({ error: "Unknown content type." }, { status: 404 });
  const access = await authorize(request);
  if (access.response) return access.response;
  let input;
  try { input = await request.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return Response.json({ error: "Invalid content fields." }, { status: 422 });
  const payload = Object.fromEntries(Object.entries(input).filter(([key, value]) => definition.fields.includes(key) && value !== undefined));
  if (Object.keys(payload).length === 0) return Response.json({ error: "No editable fields were provided." }, { status: 422 });
  if (resource === "spotlight" && payload.source_url) {
    try { if (new URL(payload.source_url).protocol !== "https:") throw new Error(); } catch { return Response.json({ error: "Public source links must use HTTPS." }, { status: 422 }); }
  }
  const { data, error } = await access.supabase.from(definition.table).update(payload).eq(definition.key || "slug", slug).select().maybeSingle();
  if (error) return Response.json({ error: error.message }, { status: 422 });
  if (!data) return Response.json({ error: "Content was not found." }, { status: 404 });
  const urls = data.image_path && !data.image_path.startsWith("/") ? await createSignedMediaUrls([data.image_path], 3600) : {};
  return Response.json({ data: { ...data, image_url: data.image_path?.startsWith("/") ? data.image_path : urls[data.image_path] || null } }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function DELETE(request, { params }) {
  const { resource, slug } = await params;
  const definition = resources[resource];
  if (!definition) return Response.json({ error: "Unknown content type." }, { status: 404 });
  const access = await authorize(request);
  if (access.response) return access.response;
  const { error } = await access.supabase.from(definition.table).delete().eq(definition.key || "slug", slug);
  if (error) return Response.json({ error: error.message }, { status: 422 });
  return new Response(null, { status: 204 });
}
