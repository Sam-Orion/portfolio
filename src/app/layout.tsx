import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono, Reenie_Beanie } from "next/font/google";
import Backdrop from "@/components/Backdrop";
import Chrome from "@/components/Chrome";
import SiteProvider from "@/components/SiteProvider";
import Spine from "@/components/Spine";
import { profile } from "@/data/profile";
import "./globals.css";

const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
});
const hand = Reenie_Beanie({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

const description =
  "AI engineer building RAG pipelines, LLM agents and full-stack AI products. Currently at Tech Mahindra.";

export const metadata: Metadata = {
  // Vercel sets this to the production domain; locally it falls back to localhost.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: { default: `${profile.name} — AI Engineer`, template: `%s | ${profile.name}` },
  description,
  openGraph: {
    title: `${profile.name} — AI Engineer`,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2236e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${hand.variable}`}
    >
      <body>
        <noscript>
          <style>{`.rv,.hand{opacity:1!important;transform:none!important}h1 .w span{transform:none!important}#stream{opacity:1!important}`}</style>
        </noscript>
        <SiteProvider>
          <Backdrop />
          <Spine />
          <Chrome />
          {children}
        </SiteProvider>
      </body>
    </html>
  );
}
