"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-slow-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80')",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brown-deep/70 via-brown-deep/50 to-brown-deep/80" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-cream/10 rounded-full animate-float" />
      <div className="absolute bottom-32 right-16 w-20 h-20 border border-cream/10 rounded-full animate-float" style={{ animationDelay: "2s", animationDuration: "8s" }} />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-cream-dark/70 text-xs md:text-sm tracking-[0.5em] uppercase mb-8 animate-fade-in-down" style={{ animationDelay: "0.2s" }}>
          Since 2018 &middot; Hangzhou
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-6xl md:text-8xl lg:text-9xl font-bold text-cream mb-4 leading-none tracking-tight animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          MORI
          <span className="block text-cream-dark/90">CAFE</span>
        </h1>
        <p className="font-[family-name:var(--font-playfair)] text-2xl md:text-4xl text-cream-dark/80 mb-8 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          森咖啡
        </p>
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-cream/50 to-transparent mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.8s" }} />
        <p className="text-cream-dark/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12 animate-fade-in-up" style={{ animationDelay: "1s" }}>
          在城市的喧嚣中，为你保留一方宁静。
          <br className="hidden md:block" />
          一杯咖啡，一段时光，一份温暖。
        </p>
        <a
          href="#menu"
          className="inline-block px-12 py-4 bg-cream/10 border border-cream/30 text-cream rounded-full hover:bg-cream/20 hover:border-cream/50 transition-all duration-500 tracking-[0.2em] text-sm animate-fade-in-up backdrop-blur-sm group"
          style={{ animationDelay: "1.2s" }}
        >
          <span className="group-hover:tracking-[0.4em] transition-all duration-300">
            探索菜单
          </span>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: "1.5s" }}>
        <div className="flex flex-col items-center gap-2">
          <span className="text-cream/40 text-xs tracking-[0.3em]">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/40 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
