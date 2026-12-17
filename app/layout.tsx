import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { site } from "@/content/site";

const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "SALTON — Estúdio digital independente", template: "%s — SALTON" },
  description: site.description,
  applicationName: "SALTON",
  keywords: ["estúdio digital", "design", "desenvolvimento web", "sistemas personalizados", "identidade visual", "automação com IA", "portfólio"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "SALTON",
    title: "SALTON — Estúdio digital independente",
    description: site.description,
    images: [{ url: "og.jpg", width: 1200, height: 630, alt: "SALTON — estúdio digital independente" }],
  },
  twitter: { card: "summary_large_image", title: "SALTON — Estúdio digital independente", description: site.description, images: ["og.jpg"] },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0b0b0a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <noscript>
          <style>{`.intro{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
