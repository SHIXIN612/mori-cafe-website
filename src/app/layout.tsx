import type { Metadata, Viewport } from "next";
import { Playfair_Display, Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MORI CAFE 森咖啡 | 杭州精品咖啡店",
    template: "%s | MORI CAFE 森咖啡",
  },
  description:
    "MORI CAFE 森咖啡 - 一杯咖啡，一段时光。杭州精品咖啡店，提供手冲咖啡、拿铁、抹茶拿铁、手作甜品。温暖日式风格，舒适阅读空间。",
  keywords: [
    "咖啡店",
    "杭州咖啡",
    "精品咖啡",
    "手冲咖啡",
    "拿铁",
    "抹茶拿铁",
    "甜品",
    "MORI CAFE",
    "森咖啡",
  ],
  authors: [{ name: "MORI CAFE" }],
  creator: "MORI CAFE",
  publisher: "MORI CAFE",
  metadataBase: new URL("https://mori-cafe.vercel.app"),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://mori-cafe.vercel.app",
    siteName: "MORI CAFE 森咖啡",
    title: "MORI CAFE 森咖啡 | 杭州精品咖啡店",
    description:
      "MORI CAFE 森咖啡 - 一杯咖啡，一段时光。杭州精品咖啡店，提供手冲咖啡、拿铁、抹茶拿铁、手作甜品。",
    images: [
      {
        url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "MORI CAFE 森咖啡",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MORI CAFE 森咖啡 | 杭州精品咖啡店",
    description:
      "MORI CAFE 森咖啡 - 一杯咖啡，一段时光。杭州精品咖啡店。",
    images: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80",
    ],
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${playfair.variable} ${notoSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-[family-name:var(--font-noto)] antialiased bg-cream text-brown-deep">
        {children}
      </body>
    </html>
  );
}
