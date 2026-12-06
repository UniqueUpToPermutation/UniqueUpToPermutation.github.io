import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { PROFILE_IMAGE, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/constants";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    images: [PROFILE_IMAGE],
  },
  icons: {
    // An ensō (zen brush circle). The SVG adapts to dark browser themes; the
    // PNGs are fallbacks for browsers without SVG icon support.
    icon: [
      { url: "/favicon/icon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
    other: [{ rel: "mask-icon", url: "/favicon/safari-pinned-tab.svg", color: "#000000" }],
  },
  manifest: "/favicon/site.webmanifest",
  other: {
    "msapplication-TileColor": "#f7f4ee",
    "msapplication-config": "/favicon/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  themeColor: "#000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
