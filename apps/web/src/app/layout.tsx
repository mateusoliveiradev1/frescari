import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";

import { SiteFooter } from "@/components/site-footer";
import { GlobalNav } from "@/components/global-nav";
import { sanitizeEnvValue } from "@/lib/env";
import {
  buildSeoMetadata,
  SITE_DEFAULT_DESCRIPTION,
  SITE_DEFAULT_TITLE,
} from "@/lib/seo";
import { TRPCProvider } from "@/trpc/Provider";

import "./globals.css";

const playfairDisplay = Playfair_Display({
  display: "swap",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "900"],
});

// No italic: every italic on the site is in the display font, so loading
// DM Sans italic only added a preloaded font file to each page.
const dmSans = DM_Sans({
  display: "swap",
  style: ["normal"],
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

const googleSiteVerification = sanitizeEnvValue(
  process.env.GOOGLE_SITE_VERIFICATION,
);
const BRAND_ASSET_VERSION = "20260409d";

function brandAsset(path: string) {
  return `${path}?v=${BRAND_ASSET_VERSION}`;
}

const baseMetadata = buildSeoMetadata({
  description: SITE_DEFAULT_DESCRIPTION,
  path: "/",
  title: SITE_DEFAULT_TITLE,
});

export const metadata: Metadata = {
  ...baseMetadata,
  appleWebApp: {
    title: "Frescari",
  },
  icons: {
    apple: [
      {
        sizes: "180x180",
        type: "image/png",
        url: brandAsset("/apple-touch-icon.png"),
      },
    ],
    icon: [
      {
        sizes: "96x96",
        type: "image/png",
        url: brandAsset("/favicon-96x96.png"),
      },
      { url: brandAsset("/favicon.ico") },
    ],
    shortcut: [brandAsset("/favicon.ico")],
  },
  manifest: brandAsset("/site.webmanifest"),
  verification: googleSiteVerification
    ? {
        google: googleSiteVerification,
      }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0d3321",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="pt-BR">
      <body
        className={`${playfairDisplay.variable} ${dmSans.variable} antialiased`}
      >
        <TRPCProvider>
          <a className="skip-link" href="#conteudo-principal">
            Pular para o conteúdo principal
          </a>
          <GlobalNav />
          <div id="conteudo-principal" tabIndex={-1}>
            {children}
          </div>
          <SiteFooter />
          <Toaster closeButton position="top-right" richColors />
        </TRPCProvider>
        <Analytics />
      </body>
    </html>
  );
}
