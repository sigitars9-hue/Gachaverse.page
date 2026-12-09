import { SITE_URL } from "@/lib/seo";
import { getAdmins } from "@/lib/adminsDb";

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();

  const staticPages = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/groups`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/peraturan`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/admins`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/admins/hierarki`, changeFrequency: "monthly", priority: 0.5 },
  ].map((p) => ({ ...p, lastModified: now }));

  // Profil admin dinamis. Kalau DB gagal, sitemap tetap jalan dengan halaman statis.
  let adminPages = [];
  try {
    const admins = await getAdmins();
    adminPages = (admins ?? [])
      .filter((a) => a?.slug)
      .map((a) => ({
        url: `${SITE_URL}/admins/${a.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.5,
      }));
  } catch (e) {
    console.warn("sitemap: gagal ambil admins", e);
  }

  // Halaman /builds/[slug] belum dimasukkan karena daftar slug-nya ada di file
  // public/builds/*.txt. Lihat catatan di bawah jika ingin ditambahkan.
  return [...staticPages, ...adminPages];
}
