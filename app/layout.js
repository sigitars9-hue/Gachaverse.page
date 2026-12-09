import "./globals.css";
import { Geist } from "next/font/google";
import FloatingHeaderControls from "../components/FloatingHeaderControls";
import ToTopButton from "../components/ToTopButton";
import AiChatWidget from "@/components/AiChatWidget";
import { SITE_URL, SITE_NAME, SITE_DESC, DEFAULT_OG_IMAGE } from "@/lib/seo";

const siteTitle = "Gachaverse.id - Komunitas Game Gacha Indonesia";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: siteTitle,
    template: "%s | Gachaverse.id",
  },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  keywords: [
    "gachaverse",
    "gachaverse.id",
    "komunitas gacha indonesia",
    "game gacha",
    "gacha games",
    "komunitas game indonesia",
    "info game gacha",
    "panduan game gacha",
    "build karakter gacha",
    "main bareng gacha",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "games",

  // CATATAN: canonical sengaja TIDAK di-set di sini. Kalau di root, semua halaman
  // anak ikut mewarisi canonical "/" dan Google bisa mengabaikan halaman lain.
  // Canonical diatur per halaman lewat buildMetadata().

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: SITE_NAME,
    title: siteTitle,
    description: SITE_DESC,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Gachaverse.id - Komunitas Game Gacha Indonesia",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: SITE_DESC,
    images: [DEFAULT_OG_IMAGE],
    // creator: "@usernamekamu",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  // verification: { google: "KODE_VERIFIKASI_GOOGLE_SEARCH_CONSOLE" },
};

export const viewport = {
  themeColor: "#0b6fd6",
  width: "device-width",
  initialScale: 1,
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESC,
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.jpg`,
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="bg-black">
      <body className={`${geist.className} antialiased text-white selection:bg-blue-600 selection:text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <FloatingHeaderControls hideOnHome={true} containerMax="max-w-6xl" topOffsetRem={1.5} />
        {children}
        <ToTopButton threshold={400} />
        <AiChatWidget />
      </body>
    </html>
  );
}
