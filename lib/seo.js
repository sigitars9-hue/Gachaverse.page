// lib/seo.js
// Helper metadata supaya setiap halaman punya canonical + OG + Twitter yang konsisten.
// (Di Next.js, openGraph/twitter di halaman anak MENGGANTI total milik layout,
//  jadi gambar harus disebut ulang. Helper ini yang mengurusnya.)

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://gachaverse.id").replace(/\/$/, "");
export const SITE_NAME = "Gachaverse.id";
export const SITE_DESC =
  "Gachaverse.id adalah komunitas game gacha Indonesia. Temukan info, panduan, dan teman main bareng untuk berbagai game gacha favoritmu. Let's play together!";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

export function buildMetadata({
  title,
  description = SITE_DESC,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  noindex = false,
} = {}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Komunitas Game Gacha Indonesia`;
  const alt = imageAlt || fullTitle;
  const isDefaultImage = image === DEFAULT_OG_IMAGE;

  return {
    title: title || undefined,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "id_ID",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          ...(isDefaultImage ? { width: 1200, height: 630 } : {}),
          alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
