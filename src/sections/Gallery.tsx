import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    alt: "咖啡店内景",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80",
    alt: "咖啡吧台",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80",
    alt: "咖啡豆",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=600&q=80",
    alt: "阅读角落",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&q=80",
    alt: "甜品展示",
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 md:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-brown-medium text-sm tracking-[0.4em] uppercase mb-4">
            Our Space
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-brown-deep mb-6">
            店铺环境
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brown-light to-brown-accent rounded-full mx-auto mb-8" />
          <p className="text-brown-medium/60 mt-4 max-w-xl mx-auto text-lg leading-relaxed">
            温暖的灯光、木质的桌椅、绿植的点缀，每一个角落都值得停留。
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8 auto-rows-[200px] md:auto-rows-[280px]">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className={`${img.span} rounded-[2rem] overflow-hidden shadow-lg shadow-brown-deep/5 group cursor-pointer relative`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-cream font-medium tracking-wide">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
