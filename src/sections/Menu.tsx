import Image from "next/image";

const menuItems = [
  {
    name: "拿铁咖啡",
    nameEn: "Caffè Latte",
    description: "香醇浓缩与丝滑牛奶的完美融合，经典永不过时",
    price: "¥32",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80",
    tag: "人气之选",
  },
  {
    name: "手冲咖啡",
    nameEn: "Pour Over",
    description: "单品豆手工冲泡，品味产地风土的独特韵味",
    price: "¥38",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    tag: "主厨推荐",
  },
  {
    name: "抹茶拿铁",
    nameEn: "Matcha Latte",
    description: "宇治抹茶与燕麦奶的相遇，清新回甘",
    price: "¥35",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80",
    tag: "季节限定",
  },
  {
    name: "提拉米苏",
    nameEn: "Tiramisu",
    description: "意式经典，咖啡酒香与马斯卡彭的醇厚交织",
    price: "¥42",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
    tag: "甜蜜诱惑",
  },
  {
    name: "巴斯克芝士蛋糕",
    nameEn: "Basque Cheesecake",
    description: "焦香外壳包裹绵密内心，每一口都是惊喜",
    price: "¥38",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
    tag: "网红爆款",
  },
  {
    name: "鸡肉可颂三明治",
    nameEn: "Chicken Croissant",
    description: "酥脆可颂夹嫩滑鸡肉，元气满满的能量之选",
    price: "¥45",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80",
    tag: "轻食首选",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-28 md:py-36 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-brown-medium text-sm tracking-[0.4em] uppercase mb-4">
            Our Menu
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-brown-deep mb-6">
            招牌菜单
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-brown-light to-brown-accent rounded-full mx-auto mb-8" />
          <p className="text-brown-medium/60 max-w-xl mx-auto leading-relaxed text-lg">
            每一款产品都经过精心研发，只为给您带来最纯粹的味觉享受
          </p>
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {menuItems.map((item) => (
            <div
              key={item.nameEn}
              className="group bg-cream rounded-[2rem] overflow-hidden shadow-lg shadow-brown-deep/5 hover:shadow-2xl hover:shadow-brown-deep/10 transition-all duration-500 hover:-translate-y-3"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Price badge */}
                <div className="absolute top-5 right-5 bg-cream/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl shadow-lg">
                  <span className="text-brown-accent font-bold text-lg">
                    {item.price}
                  </span>
                </div>
                {/* Tag */}
                <div className="absolute top-5 left-5 bg-brown-accent/90 backdrop-blur-sm px-4 py-1.5 rounded-full">
                  <span className="text-cream text-xs font-medium tracking-wider">
                    {item.tag}
                  </span>
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-brown-deep mb-2 group-hover:text-brown-accent transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-brown-light text-xs tracking-[0.2em] uppercase mb-4">
                  {item.nameEn}
                </p>
                <p className="text-brown-medium/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
