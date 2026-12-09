import { getAdmins } from "@/lib/adminsDb";
import { buildMetadata } from "@/lib/seo";
import AdminsClient from "./AdminsClient";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Tim Admin",
  description:
    "Kenalan dengan tim admin Gachaverse.id, komunitas game gacha Indonesia. Lihat profil, role, dan divisi para admin.",
  path: "/admins",
});

export default async function Page() {
  const admins = await getAdmins();
  return <AdminsClient admins={admins} />;
}
