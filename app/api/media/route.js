import { createClient } from "@supabase/supabase-js";
import { createSupabaseServiceClient } from "../../../lib/supabase/service";

const imageTables = ["categories", "collections", "pieces", "journal_entries", "homepage_sections", "spotlight_looks"];
let publishedMediaCache = { expiresAt: 0, paths: new Set() };

async function getPublishedMediaPaths(client) {
  if (publishedMediaCache.expiresAt > Date.now()) return publishedMediaCache.paths;
  const queries = imageTables.map((table) => client.from(table).select(table === "pieces" ? "image_path,gallery_paths" : "image_path").eq("published", true));
  const results = await Promise.all(queries);
  if (results.some(({ error }) => error)) throw new Error("Published media check failed.");
  const paths = new Set();
  for (const { data = [] } of results) {
    for (const item of data) {
      if (item.image_path) paths.add(item.image_path);
      for (const path of item.gallery_paths || []) paths.add(path);
    }
  }
  publishedMediaCache = { expiresAt: Date.now() + 30_000, paths };
  return paths;
}

export async function GET(request) {
  const path = new URL(request.url).searchParams.get("path");
  if (!path || path.startsWith("/") || path.length > 240 || path.includes("..") || path.includes("\\")) {
    return new Response("Not found", { status: 404 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const storage = createSupabaseServiceClient();
  if (!url || !key || !storage) return Response.json({ error: "Media storage is not configured." }, { status: 503 });

  const publicClient = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  let publishedPaths;
  try {
    publishedPaths = await getPublishedMediaPaths(publicClient);
  } catch {
    console.error("Published media check failed.");
    return new Response("Media unavailable", { status: 503 });
  }
  if (!publishedPaths.has(path)) return new Response("Not found", { status: 404 });

  const { data: file, error } = await storage.storage.from("private-site-media").download(path);
  if (error || !file) return new Response("Not found", { status: 404 });
  return new Response(await file.arrayBuffer(), {
    headers: {
      "Content-Type": file.type || "application/octet-stream",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
