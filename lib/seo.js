export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aksstagga.com";
  if (!value) return null;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.origin : null;
  } catch { return null; }
}

export function pageSeo(title, description, path, image) {
  const base = siteUrl();
  const url = base ? new URL(path, base).href : undefined;
  const preview = base ? new URL(image?.startsWith("/") && !image.startsWith("/api/") ? image : "/images/hero-couture-ref.webp", base).href : undefined;
  return {
    title, description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: { title, description, siteName: "AKSSTAGGA", type: "website", ...(url ? { url } : {}), ...(preview ? { images: [preview] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(preview ? { images: [preview] } : {}) },
  };
}
