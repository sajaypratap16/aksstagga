import "server-only";
import { createClient } from "@supabase/supabase-js";

const publicResources = {
  categories: { table: "categories", fields: "slug,name,descriptor,intro,image_path,sort_order" },
  collections: { table: "collections", fields: "slug,name,note,category,image_path,sort_order" },
  pieces: { table: "pieces", fields: "slug,name,collection_slug,category_slug,kind,reference_code,image_path,gallery_paths,description,details,sort_order" },
  journal: { table: "journal_entries", fields: "slug,title,category,summary,content,image_path,published_at,sort_order" },
  sections: { table: "homepage_sections", fields: "section_key,title,content,image_path,sort_order" },
  spotlight: { table: "spotlight_looks", fields: "slug,person_name,title,caption,image_path,source_url,sort_order" },
};

function isTableNotInstalled(error) {
  return error?.code === "PGRST205" || error?.code === "42P01" || /could not find the table .*schema cache/i.test(error?.message || "");
}

export async function getPublishedContent(resource, { slug } = {}) {
  const definition = publicResources[resource];
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!definition || !url || !key) return null;

  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  let query = supabase.from(definition.table).select(definition.fields).eq("published", true).order("sort_order", { ascending: true });
  if (slug) query = query.eq("slug", slug);
  const { data, error } = await query;
  if (error) {
    if (isTableNotInstalled(error)) return null;
    throw new Error(`Unable to read published ${resource}: ${error.message}`);
  }

  const mediaUrl = (path) => path?.startsWith("/") ? path : path ? `/api/media?path=${encodeURIComponent(path)}` : null;
  return (data || []).map((row) => ({
    ...row,
    image_url: mediaUrl(row.image_path),
    gallery_urls: (row.gallery_paths || []).map(mediaUrl).filter(Boolean),
  }));
}

export async function getPublicSettings() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const { data, error } = await supabase.from("site_settings").select("setting_key,value").eq("is_public", true);
  if (error) {
    if (isTableNotInstalled(error)) return null;
    throw new Error(`Unable to read public settings: ${error.message}`);
  }
  return Object.fromEntries((data || []).map((row) => [row.setting_key, row.value?.value ?? row.value]));
}

export const supabaseAdminResources = Object.keys(publicResources);
