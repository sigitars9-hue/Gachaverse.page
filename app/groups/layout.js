import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Grup Komunitas Game Gacha",
  description:
    "Daftar grup komunitas game gacha Gachaverse.id di Discord dan WhatsApp. Gabung, cari teman main bareng, dan diskusi game gacha favoritmu.",
  path: "/groups",
});

export default function Layout({ children }) {
  return children;
}
