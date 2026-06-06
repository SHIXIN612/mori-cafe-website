"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#home", label: "首页" },
  { href: "#about", label: "关于我们" },
  { href: "#menu", label: "招牌菜单" },
  { href: "#gallery", label: "店铺环境" },
  { href: "#contact", label: "联系我们" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-lg shadow-lg shadow-brown-deep/5"
          : "bg-transparent"
      }`}
      role="navigation"
      aria-label="主导航"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          <a
            href="#home"
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-brown-deep tracking-wider hover:text-brown-accent transition-colors duration-300"
          >
            MORI CAFE
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-10" role="menubar">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                role="menuitem"
                className="relative text-brown-medium hover:text-brown-accent transition-colors duration-300 text-sm tracking-widest uppercase group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brown-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-brown-deep hover:text-brown-accent transition-colors duration-300"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "关闭菜单" : "打开菜单"}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="menu"
        aria-hidden={!isOpen}
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-cream/98 backdrop-blur-xl border-t border-brown-light/20 px-6 py-6 space-y-1">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="block text-brown-medium hover:text-brown-accent hover:pl-2 transition-all duration-300 py-3 text-sm tracking-widest uppercase"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
