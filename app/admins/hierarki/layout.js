import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hierarki Admin",
  description:
    "Struktur hierarki dan divisi admin Gachaverse.id, komunitas game gacha Indonesia.",
  path: "/admins/hierarki",
});

export default function Layout({ children }) {
  return children;
}
