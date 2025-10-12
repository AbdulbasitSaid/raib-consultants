import type React from "react";
import type { Metadata } from "next";
import { Open_Sans, Merriweather } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Suspense } from "react";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raibconsultants.com"),
  title: {
    default:
      "RAIB Consultants Et'el Nig. Ltd. - Transforming Organizations Through Training",
    template: "%s | RAIB Consultants",
  },
  description:
    "Delivering transformative training solutions that empower organisations and drive measurable performance improvement across NGOs, government agencies, and the private sector in Nigeria.",
  keywords: [
    "training consultants Nigeria",
    "organizational development",
    "capacity building",
    "NGO training",
    "government training programs",
    "corporate training Nigeria",
    "leadership development",
    "professional development",
    "RAIB Consultants",
  ],
  authors: [{ name: "RAIB Consultants Et'el Nig. Ltd." }],
  creator: "RAIB Consultants Et'el Nig. Ltd.",
  publisher: "RAIB Consultants Et'el Nig. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://raibconsultants.com",
    siteName: "RAIB Consultants",
    title: "RAIB Consultants - Transforming Organizations Through Training",
    description:
      "Delivering transformative training solutions that empower organisations and drive measurable performance improvement across NGOs, government agencies, and the private sector.",
    images: [
      {
        url: "/raib_border_logo.png",
        width: 1200,
        height: 630,
        alt: "RAIB Consultants - Professional Training & Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAIB Consultants - Transforming Organizations Through Training",
    description:
      "Delivering transformative training solutions that empower organisations and drive measurable performance improvement.",
    images: ["/raib_border_logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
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
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} ${merriweather.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          {children}
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
