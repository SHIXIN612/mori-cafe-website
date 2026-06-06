import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl shadow-brown-deep/10">
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80"
                alt="咖啡制作"
                width={800}
                height={580}
                className="w-full h-[450px] md:h-[580px] object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-brown-light/20 rounded-[2rem] -z-10 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-cream-dark rounded-3xl -z-10" />
            {/* Floating badge */}
            <div className="absolute -bottom-5 left-10 bg-brown-accent text-cream px-8 py-4 rounded-2xl shadow-xl shadow-brown-accent/30">
              <span className="font-[family-name:var(--font-playfair)] text-lg font-bold">
                6+ Years
              </span>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-8 md:pt-8">
            <div>
              <p className="text-brown-medium text-sm tracking-[0.4em] uppercase mb-4">
                About Us
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-brown-deep leading-tight">
                一间有温度的
                <br />
                <span className="text-brown-accent">咖啡小店</span>
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-brown-light to-brown-accent rounded-full" />
            <div className="space-y-6">
              <p className="text-brown-medium/90 leading-relaxed text-lg">
                MORI CAFE 森咖啡成立于 2018 年，坐落在杭州西湖区的一隅。
                我们相信，一杯好咖啡不仅仅是饮品，更是一种生活态度。
              </p>
              <p className="text-brown-medium/70 leading-relaxed">
                我们精选来自世界各地的优质咖啡豆，坚持手工烘焙、手工冲泡，
                用心呈现每一杯咖啡最纯粹的风味。搭配主厨每日手工制作的甜品，
                为您带来一段惬意的午后时光。
              </p>
            </div>
            <div className="flex items-center gap-5 pt-6">
              <div className="w-14 h-14 bg-gradient-to-br from-brown-light/40 to-brown-accent/20 rounded-2xl flex items-center justify-center flex-shrink-0">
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="text-brown-accent font-medium italic text-lg">
                &ldquo;在森林般的宁静中，品味时光的温度。&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
