import type { Metadata } from "next";
import { Inter, Inter_Tight, Manrope, Poppins } from "next/font/google";
import Script from "next/script";
import ThemeProvider from "@/components/ThemeProvider";
import ReduxProvider from "@/components/ReduxProvider";
import { ConsultProvider } from "@/components/consult/ConsultContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  preload: true,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F7FB",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zeeshad.com"),
  title: {
    default: "Enterprise Software, AI & Digital Transformation | ZeeShad",
    template: "%s | ZeeShad",
  },
  description:
    "ZeeShad designs, builds and supports business systems that simplify operations, connect teams and help organizations grow.",
  keywords: [
    "enterprise software",
    "custom software development",
    "AI automation",
    "ERP",
    "SaaS",
    "ZeeShad",
    "School Management System",
  ],
  authors: [{ name: "ZeeShad (Private) Limited" }],
  creator: "ZeeShad (Private) Limited",
  publisher: "ZeeShad (Private) Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon-v2.png",
    shortcut: "/favicon-v2.png",
    apple: "/favicon-v2.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ZeeShad",
    title: "Technology that moves your business forward | ZeeShad",
    description:
      "Enterprise software, AI and digital transformation from ZeeShad (Private) Limited.",
    images: [
      {
        url: "/images/photos/about-hero.jpg",
        width: 1200,
        height: 630,
        alt: "ZeeShad team planning digital work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology that moves your business forward | ZeeShad",
    description:
      "Enterprise software, AI and digital transformation from ZeeShad (Private) Limited.",
    images: [
      {
        url: "/images/photos/about-hero.jpg",
        width: 1200,
        height: 630,
        alt: "ZeeShad",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${poppins.variable} ${manrope.variable}`}>
      <body style={{ backgroundColor: "#F5F7FB" }}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KHCQGS7M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ReduxProvider>
          <ThemeProvider>
            <ConsultProvider>{children}</ConsultProvider>
          </ThemeProvider>
        </ReduxProvider>
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KHCQGS7M"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
