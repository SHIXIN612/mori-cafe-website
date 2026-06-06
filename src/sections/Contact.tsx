export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-36 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-brown-medium text-sm tracking-[0.4em] uppercase mb-4">
            Contact Us
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-brown-deep mb-6">
            联系我们
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brown-light to-brown-accent rounded-full mx-auto" />
        </div>

        {/* Info cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Address */}
          <a
            href="https://uri.amap.com/marker?position=120.13,30.27&name=MORI%20CAFE%20森咖啡"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cream rounded-[2rem] p-10 text-center shadow-lg shadow-brown-deep/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group block"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-brown-light/40 to-brown-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-7 h-7 text-brown-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-brown-deep mb-3">
              店铺地址
            </h3>
            <p className="text-brown-medium/70 text-sm leading-relaxed">
              杭州市西湖区
              <br />
              文三路 268 号 102 室
            </p>
            <p className="text-brown-accent text-xs mt-3 tracking-wider">点击打开地图 &rarr;</p>
          </a>

          {/* Hours */}
          <div className="bg-cream rounded-[2rem] p-10 text-center shadow-lg shadow-brown-deep/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
            <div className="w-16 h-16 bg-gradient-to-br from-brown-light/40 to-brown-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-7 h-7 text-brown-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-brown-deep mb-3">
              营业时间
            </h3>
            <p className="text-brown-medium/70 text-sm leading-relaxed">
              周一至周五：08:00 - 21:00
              <br />
              周末及节假日：09:00 - 22:00
            </p>
            <p className="text-brown-accent text-xs mt-3 tracking-wider">全年无休</p>
          </div>

          {/* Phone */}
          <a
            href="tel:+8657188886666"
            className="bg-cream rounded-[2rem] p-10 text-center shadow-lg shadow-brown-deep/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group block"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-brown-light/40 to-brown-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-7 h-7 text-brown-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-brown-deep mb-3">
              联系电话
            </h3>
            <p className="text-brown-medium/70 text-sm leading-relaxed">
              0571-8888-6666
              <br />
              微信：MoriCafe_HZ
            </p>
            <p className="text-brown-accent text-xs mt-3 tracking-wider">点击拨打电话 &rarr;</p>
          </a>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="tel:+8657188886666"
            className="w-full sm:w-auto px-10 py-4 bg-brown-accent text-cream rounded-full hover:bg-brown-hover hover:shadow-xl hover:shadow-brown-accent/20 transition-all duration-300 text-center tracking-[0.2em] text-sm font-medium"
          >
            预约座位
          </a>
          <a
            href="https://uri.amap.com/marker?position=120.13,30.27&name=MORI%20CAFE%20森咖啡&callnative=1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-4 border-2 border-brown-accent text-brown-accent rounded-full hover:bg-brown-accent hover:text-cream hover:shadow-xl hover:shadow-brown-accent/20 transition-all duration-300 text-center tracking-[0.2em] text-sm font-medium"
          >
            地图导航
          </a>
        </div>
      </div>
    </section>
  );
}
