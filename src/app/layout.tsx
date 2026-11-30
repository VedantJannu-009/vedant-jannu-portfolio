import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vedantjannu.vercel.app";

const geist = localFont({
  src: "../../assets/fonts/geist-latin.woff2",
  variable: "--font-geist",
  display: "swap",
  weight: "400",
});

const instrument = localFont({
  src: "../../assets/fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
});

const jetbrains = localFont({
  src: "../../assets/fonts/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vedant Jannu — Full-Stack Developer",
  description:
    "Interactive, console-first portfolio for Vedant Jannu: full-stack web, AI-powered features, and security-minded engineering.",
  icons: { icon: `${basePath}/favicon.svg` },
  keywords: [
    "Vedant Jannu",
    "full-stack developer",
    "cybersecurity",
    "Flutter",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: "Vedant Jannu" }],
  creator: "Vedant Jannu",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Vedant Jannu — Full-Stack Developer",
    description: "Explore verified projects, skills, and experience through a working developer console.",
    url: "/",
    siteName: "Vedant Jannu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedant Jannu — Full-Stack Developer",
    description: "Interactive, console-first portfolio for full-stack web, AI, and security-minded engineering.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
