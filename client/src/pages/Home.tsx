// ELARA 首頁 — 現代都會女性（Urban Chic）設計
// 主色：深海軍藍 + 玫瑰金，字體：Playfair Display + Montserrat + Noto Sans TC
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Star, Shield, Truck, RefreshCw, MessageCircle } from "lucide-react";
import { products, categories, getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [visible, setVisible] = useState(false);
  const featured = getFeaturedProducts();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "oklch(0.22 0.04 255)" }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/manus-storage/hero_banner_79f67d35.png"
            alt="ELARA Hero"
            className="w-full h-full object-cover opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, oklch(0.22 0.04 255 / 0.95) 40%, oklch(0.22 0.04 255 / 0.5) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="container relative z-10 pt-24 pb-16">
          <div className="max-w-2xl">
            <div
              className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <p
                className="text-xs tracking-[0.3em] uppercase mb-6"
                style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
              >
                2025 Summer Collection
              </p>
              <h1
                className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                每一步，
                <br />
                <em className="not-italic" style={{ color: "oklch(0.72 0.08 50)" }}>
                  都是你
                </em>
              </h1>
              <p
                className="text-lg mb-10 leading-relaxed"
                style={{ color: "oklch(0.80 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
              >
                為懂得欣賞美的現代女性打造的精品鞋履，從日常到宴會，每一雙鞋都是對品味的宣言。
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/casual">
                  <button className="btn-rose-gold px-8 py-4 text-sm">
                    探索本季新品
                  </button>
                </Link>
                <Link href="/about">
                  <button
                    className="px-8 py-4 text-sm font-semibold border flex items-center gap-2 transition-all hover:bg-white/10"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      borderColor: "white",
                      color: "white",
                    }}
                  >
                    品牌故事 <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-12" style={{ background: "oklch(0.72 0.08 50 / 0.6)" }} />
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll
          </p>
        </div>
      </section>

      {/* ===== CATEGORY SECTION ===== */}
      <section className="py-20" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Shop by Category
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              探索鞋款系列
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                id: "casual",
                name: "休閒鞋",
                sub: "Casual",
                href: "/casual",
                img: "/manus-storage/casual_01_14df3822.png",
                count: 5,
              },
              {
                id: "running",
                name: "跑步鞋",
                sub: "Running",
                href: "/running",
                img: "/manus-storage/running_01_7753b160.png",
                count: 4,
              },
              {
                id: "heels",
                name: "高跟鞋",
                sub: "Heels",
                href: "/heels",
                img: "/manus-storage/heels_01_5606e133.png",
                count: 3,
              },
              {
                id: "other",
                name: "其他類",
                sub: "Others",
                href: "/other",
                img: "/manus-storage/other_01_5acba622.png",
                count: 6,
              },
            ].map((cat) => (
              <Link key={cat.id} href={cat.href}>
                <div className="group relative overflow-hidden aspect-[3/4] cursor-pointer">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(to top, oklch(0.22 0.04 255 / 0.85) 0%, transparent 60%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p
                      className="text-xs tracking-widest uppercase mb-1"
                      style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {cat.sub}
                    </p>
                    <h3
                      className="text-xl font-bold text-white mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {cat.name}
                    </h3>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.80 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {cat.count} 款商品
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p
                className="text-xs tracking-[0.25em] uppercase mb-3"
                style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
              >
                Featured
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
              >
                精選推薦
              </h2>
            </div>
            <Link href="/casual">
              <button
                className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-70"
                style={{ color: "oklch(0.22 0.04 255)", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}
              >
                查看全部 <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BANNER SECTION ===== */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "oklch(0.22 0.04 255)" }}
      >
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4"
                style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
              >
                New Arrivals
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                2025 夏季
                <br />
                <em className="not-italic" style={{ color: "oklch(0.72 0.08 50)" }}>
                  新品上市
                </em>
              </h2>
              <p
                className="text-base mb-8 leading-relaxed"
                style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
              >
                從涼爽的夏日涼鞋到輕盈的運動鞋，本季新品以自然色系與精緻工藝，詮釋現代女性的多面風格。
              </p>
              <Link href="/other">
                <button className="btn-rose-gold px-8 py-3 text-sm">
                  立即探索
                </button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                "/manus-storage/other_01_5acba622.png",
                "/manus-storage/heels_02_9914cf1f.png",
                "/manus-storage/casual_03_a54d59c1.png",
                "/manus-storage/boots_03_783b0ed2.png",
              ].map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden">
                  <img
                    src={img}
                    alt={`New arrival ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-16" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: "免費配送",
                desc: "NT$3,000 以上訂單免運費",
              },
              {
                icon: RefreshCw,
                title: "30 天退換貨",
                desc: "無憂購物保障",
              },
              {
                icon: Shield,
                title: "正品保證",
                desc: "100% 原廠正品",
              },
              {
                icon: Star,
                title: "會員積分",
                desc: "每消費 NT$100 得 1 點",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ background: "oklch(0.22 0.04 255 / 0.08)" }}
                >
                  <Icon size={20} style={{ color: "oklch(0.22 0.04 255)" }} />
                </div>
                <h4
                  className="text-sm font-bold mb-1"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}
                >
                  {title}
                </h4>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LINE CTA ===== */}
      <section className="py-16 bg-white">
        <div className="container">
          <div
            className="rounded-none p-10 md:p-16 text-center relative overflow-hidden"
            style={{ background: "#06C755" }}
          >
            <MessageCircle
              size={48}
              className="mx-auto mb-4 text-white opacity-80"
            />
            <h2
              className="text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              加入 ELARA LINE 官方群組
            </h2>
            <p
              className="text-white/90 mb-8 text-base"
              style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
            >
              搶先獲得新品資訊、獨家優惠與限時特賣，與 ELARA 社群一起分享時尚生活。
            </p>
            <Link href="/line">
              <button
                className="px-10 py-4 text-sm font-bold tracking-widest uppercase transition-all hover:opacity-90 hover:scale-105"
                style={{
                  background: "white",
                  color: "#06C755",
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                立即加入
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
