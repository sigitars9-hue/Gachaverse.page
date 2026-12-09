import { notFound } from "next/navigation";
import { getAdminBySlug } from "@/lib/adminsDb";
import { buildMetadata } from "@/lib/seo";
import ClientProfile from "./ClientProfile";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const admin = await getAdminBySlug(slug);

  if (!admin) {
    return { title: "Admin tidak ditemukan", robots: { index: false, follow: false } };
  }

  const role = admin.role ? ` (${admin.role})` : "";
  return buildMetadata({
    title: `${admin.name}${role}`,
    description: `Profil ${admin.name}${admin.role ? `, ${admin.role}` : ""} di komunitas game gacha Gachaverse.id.`,
    path: `/admins/${slug}`,
    image: admin.img || "/og-image.jpg",
    imageAlt: `Foto ${admin.name}`,
    type: "profile",
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const admin = await getAdminBySlug(slug);
  if (!admin) notFound();
  return <ClientProfile admin={admin} />;
}
