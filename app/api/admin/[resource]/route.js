import { getSiteAdmin } from "../../../../lib/supabase/auth";
import { createSignedMediaUrls } from "../../../../lib/supabase/service";

const resources = {
  categories: { table: "categories", fields: ["slug", "name", "descriptor", "intro", "image_path", "sort_order", "published"] },
  collections: { table: "collections", fields: ["slug", "name", "note", "category", "image_path", "sort_order", "published"] },
  pieces: { table: "pieces", fields: ["slug", "name", "collection_slug", "category_slug", "kind", "reference_code", "image_path", "gallery_paths", "description", "details", "sort_order", "published"] },
  journal: { table: "journal_entries", fields: ["slug", "title", "category", "summary", "content", "image_path", "published_at", "sort_order", "published"] },
  sections: { table: "homepage_sections", fields: ["section_key", "title", "content", "image_path", "sort_order", "published"] },
  spotlight: { table: "spotlight_looks", fields: ["slug", "person_name", "title", "caption", "image_path", "source_url", "permission_confirmed", "sort_order", "published"] },
};

function sameOrigin(request) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

function cleanPayload(input, fields) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  return Object.fromEntries(Object.entries(input).filter(([key, value]) => fields.includes(key) && value !== undefined));
}

async function authorize(request) {
  if (!sameOrigin(request)) return { response: Response.json({ error: "Cross-origin request blocked." }, { status: 403 }) };
  const { supabase, user } = await getSiteAdmin();
  if (!supabase) return { response: Response.json({ error: "Supabase is not configured." }, { status: 503 }) };
  if (!user) return { response: Response.json({ error: "Admin access required." }, { status: 401 }) };
  return { supabase };
}

export async function GET(request, { params }) {
  const { resource } = await params;
  const definition = resources[resource];
  if (!definition) return Response.json({ error: "Unknown content type." }, { status: 404 });
  const access = await authorize(request);
  if (access.response) return access.response;
  const { data, error } = await access.supabase.from(definition.table).select("*").order("sort_order", { ascending: true });
  if (error) return Response.json({ error: "Could not load content." }, { status: 500 });
  const paths = (data || []).flatMap((row) => [row.image_path, ...(row.gallery_paths || [])]).filter((path) => path && !path.startsWith("/"));
  const signedUrls = await createSignedMediaUrls(paths, 3600);
  const withImages = (data || []).map((row) => ({ ...row, image_url: row.image_path?.startsWith("/") ? row.image_path : signedUrls[row.image_path] || null }));
  return Response.json({ data: withImages }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request, { params }) {
  const { resource } = await params;
  const definition = resources[resource];
  if (!definition) return Response.json({ error: "Unknown content type." }, { status: 404 });
  const access = await authorize(request);
  if (access.response) return access.response;

  let input;
  try { input = await request.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const payload = cleanPayload(input, definition.fields);
  if (!payload || Object.keys(payload).length === 0) return Response.json({ error: "No editable fields were provided." }, { status: 422 });
  if (resource === "spotlight" && payload.source_url) {
    try { if (new URL(payload.source_url).protocol !== "https:") throw new Error(); } catch { return Response.json({ error: "Public source links must use HTTPS." }, { status: 422 }); }
  }
  if (!payload.slug && (payload.name || payload.person_name || payload.title)) payload.slug = String(payload.name || payload.person_name || payload.title).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (resource === "pieces" && !payload.reference_code) payload.reference_code = `AK-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  if (resource === "sections" && !payload.section_key && payload.title) payload.section_key = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const { data, error } = await access.supabase.from(definition.table).insert(payload).select().single();
  if (error) return Response.json({ error: error.message }, { status: 422 });
  return Response.json({ data }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
}
