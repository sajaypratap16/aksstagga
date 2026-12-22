import { getSiteAdmin } from "../../../../lib/supabase/auth";
import { createSupabaseServiceClient, createSignedMediaUrls } from "../../../../lib/supabase/service";

const mimeExtensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return Response.json({ error: "Cross-origin request blocked." }, { status: 403 });
  const { user } = await getSiteAdmin();
  if (!user) return Response.json({ error: "Admin access required." }, { status: 401 });
  const storage = createSupabaseServiceClient();
  if (!storage) return Response.json({ error: "Storage service key is not configured." }, { status: 503 });

  let form;
  try { form = await request.formData(); } catch { return Response.json({ error: "Expected a multipart image upload." }, { status: 400 }); }
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "Choose an image to upload." }, { status: 422 });
  const extension = mimeExtensions[file.type];
  if (!extension) return Response.json({ error: "Use a JPG, PNG, WebP or AVIF image." }, { status: 415 });
  if (file.size > 12 * 1024 * 1024) return Response.json({ error: "Images must be 12 MB or smaller." }, { status: 413 });

  const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
  const { error } = await storage.storage.from("private-site-media").upload(path, file, { contentType: file.type, cacheControl: "600", upsert: false });
  if (error) return Response.json({ error: "Image upload failed." }, { status: 500 });
  const urls = await createSignedMediaUrls([path], 600);
  return Response.json({ path, signedUrl: urls[path] || null }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
}
