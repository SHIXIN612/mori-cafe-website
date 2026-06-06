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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "MORI CAFE 森咖啡",
  description:
    "MORI CAFE 森咖啡 - 一杯咖啡，一段时光。杭州精品咖啡店，提供手冲咖啡、拿铁、抹茶拿铁、手作甜品。",
  url: "https://mori-cafe.vercel.app",
  telephone: "+86-571-8888-6666",
  address: {
    "@type": "PostalAddress",
    streetAddress: "文三路 268 号 102 室",
    addressLocality: "杭州市",
    addressRegion: "浙江省",
    postalCode: "310000",
    addressCountry: "CN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 30.27,
    longitude: 120.13,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80",
  priceRange: "¥32-¥45",
  servesCuisine: ["Coffee", "Dessert", "Light Meal"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
