import { buildMetadata } from "@/lib/seo";

// Halaman ini memakai query (?role=...), jadi canonical dipatok ke path utamanya.
export const metadata = buildMetadata({
  title: "Daftar Admin per Divisi",
  description: "Daftar admin Gachaverse.id berdasarkan role dan divisi.",
  path: "/admins/hierarki/listadmin",
});

export default function Layout({ children }) {
  return children;
}
