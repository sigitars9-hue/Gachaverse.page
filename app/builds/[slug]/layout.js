import { promises as fs } from "fs";
import path from "path";
import { buildMetadata } from "@/lib/seo";

async function readBuild(slug) {
  // cegah path traversal
  if (!/^[a-z0-9-_]+$/i.test(slug)) return null;
  try {
    const file = path.join(process.cwd(), "public", "builds", `${slug}.txt`);
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = await readBuild(slug);

  if (!b) {
    return buildMetadata({
      title: "Build Karakter",
      description: "Rekomendasi build karakter game gacha dari komunitas Gachaverse.id.",
      path: `/builds/${slug}`,
    });
  }

  const meta = [b.element, b.path, b.role].filter(Boolean).join(" • ");
  return buildMetadata({
    title: `Build ${b.name}`,
    description: `Build ${b.name}${meta ? ` (${meta})` : ""}: relic, light cone, tim terbaik, prioritas stat, dan eidolon. Panduan dari komunitas Gachaverse.id.`,
    path: `/builds/${slug}`,
    image: b.portrait || "/og-image.jpg",
    imageAlt: `Build ${b.name}`,
  });
}

export default function Layout({ children }) {
  return children;
}
