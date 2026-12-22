import { getPublishedContent, supabaseAdminResources } from "../../../../lib/supabase/content";

export async function GET(request, { params }) {
  const { resource } = await params;
  if (!supabaseAdminResources.includes(resource)) return Response.json({ error: "Unknown content type." }, { status: 404 });
  try {
    const url = new URL(request.url);
    const data = await getPublishedContent(resource, { slug: url.searchParams.get("slug") || undefined });
    if (data === null) return Response.json({ error: "Supabase is not configured." }, { status: 503 });
    return Response.json({ data }, { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } });
  } catch (error) {
    console.error("Public content read failed:", error.message);
    return Response.json({ error: "Could not load published content." }, { status: 500 });
  }
}
