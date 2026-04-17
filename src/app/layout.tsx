import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://merugardenlodge.com'),
  title: "Meru Garden Lodge | Cultural Garden Lodge in Tengeru, Arusha",
  description: "Where Mount Meru meets authentic Africa. A cultural garden lodge — your gateway to Serengeti, Ngorongoro & Kilimanjaro. 8 spacious rooms, B&B, pool, and Meru heritage.",
  icons: {
    icon: [
      { url: '/images/favicon-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/images/favicon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/images/favicon-light.png',
  },
  openGraph: {
    title: "Meru Garden Lodge | Cultural Garden Lodge in Tengeru, Arusha",
    description: "Where Mount Meru meets authentic Africa. A cultural garden lodge — your gateway to Serengeti, Ngorongoro & Kilimanjaro.",
    url: "https://merugardenlodge.com",
    siteName: "Meru Garden Lodge",
    images: [
      {
        url: "/images/social-share.png",
        width: 1200,
        height: 630,
        alt: "Meru Garden Lodge — Cultural Garden Lodge in Tengeru, Arusha",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meru Garden Lodge | Cultural Garden Lodge in Tengeru, Arusha",
    description: "Where Mount Meru meets authentic Africa. A cultural garden lodge — your gateway to Serengeti, Ngorongoro & Kilimanjaro.",
    images: ["/images/social-share.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${inter.variable} antialiased`}>
        <ConvexClientProvider>
          {children}
          <WhatsAppWidget />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
