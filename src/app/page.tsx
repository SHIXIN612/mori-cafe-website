import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Menu from "@/sections/Menu";
import Gallery from "@/sections/Gallery";
import Contact from "@/sections/Contact";

export const metadata = {
  title: "MORI CAFE 森咖啡 | 杭州精品咖啡店",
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
  openGraph: {
    title: "MORI CAFE 森咖啡 | 杭州精品咖啡店",
    description:
      "MORI CAFE 森咖啡 - 一杯咖啡，一段时光。杭州精品咖啡店，提供手冲咖啡、拿铁、抹茶拿铁、手作甜品。",
    url: "https://mori-cafe.vercel.app",
    siteName: "MORI CAFE 森咖啡",
    locale: "zh_CN",
    type: "website",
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
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
