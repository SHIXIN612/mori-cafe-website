export default function Footer() {
  return (
    <footer className="bg-brown-deep text-cream-dark/70 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 items-center">
          {/* Logo */}
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-cream mb-3">
              MORI CAFE
            </h3>
            <p className="text-sm tracking-widest">森咖啡 &middot; 杭州</p>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center space-x-5">
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 hover:scale-110 transition-all duration-300"
              aria-label="微信"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05a6.558 6.558 0 01-.259-1.822c0-3.77 3.517-6.822 7.855-6.822.26 0 .514.015.764.04C16.857 4.97 13.122 2.188 8.691 2.188zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm3.557 3.275c-3.725 0-6.747 2.566-6.747 5.728 0 3.162 3.022 5.728 6.747 5.728.71 0 1.403-.098 2.056-.28a.713.713 0 01.592.08l1.57.92a.268.268 0 00.138.044.24.24 0 00.238-.242c0-.059-.023-.117-.039-.175l-.322-1.22a.488.488 0 01.175-.548c1.514-1.12 2.493-2.77 2.493-4.607 0-3.162-3.022-5.728-6.747-5.728h-.154zm-2.28 2.992c.53 0 .96.435.96.972s-.43.972-.96.972-.96-.435-.96-.972.43-.972.96-.972zm4.56 0c.53 0 .96.435.96.972s-.43.972-.96.972-.96-.435-.96-.972.43-.972.96-.972z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 hover:scale-110 transition-all duration-300"
              aria-label="小红书"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14h-9a.5.5 0 01-.5-.5v-7a.5.5 0 01.5-.5h9a.5.5 0 01.5.5v7a.5.5 0 01-.5.5z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 hover:scale-110 transition-all duration-300"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm tracking-wider">
              &copy; {new Date().getFullYear()} MORI CAFE 森咖啡
            </p>
            <p className="text-xs mt-2 text-cream-dark/40 tracking-wider">
              All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
