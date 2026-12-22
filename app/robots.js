import { siteUrl } from "../lib/seo";

export const dynamic = "force-dynamic";
export default function robots() {
  const base = siteUrl();
  return { rules: { userAgent: "*", disallow: ["/admin", "/api/"] }, ...(base ? { sitemap: `${base}/sitemap.xml` } : {}) };
}
