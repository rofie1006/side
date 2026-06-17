// ELARA 品牌故事頁
import { Link } from "wouter";
import { Award, Heart, Leaf, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-[72px]">
      {/* Hero */}
      <div
        className="relative h-72 md:h-96 flex items-end overflow-hidden"
        style={{ background: "oklch(0.22 0.04 255)" }}
      >
        <img
          src="/manus-storage/hero_banner_79f67d35.png"
          alt="About ELARA"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, oklch(0.22 0.04 255 / 0.95) 0%, transparent 50%)" }} />
        <div className="container relative z-10 pb-12">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Our Story
          </p>
          <h1
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            品牌故事
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p
                className="text-xs tracking-[0.25em] uppercase mb-4"
                style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
              >
                About ELARA
              </p>
              <h2
                className="text-4xl font-bold mb-6"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
              >
                每一雙鞋，
                <br />
                都是一個故事
              </h2>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                ELARA 創立於 2018 年，由一群熱愛時尚與工藝的女性創業者共同打造。品牌名稱源自希臘神話中的仙女「Elara」，象徵優雅、自由與無限可能。
              </p>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                我們相信，一雙好鞋不僅僅是配件，更是個人風格的延伸與自我表達的媒介。從設計草圖到成品，每一雙 ELARA 鞋履都經過嚴格的品質把關，確保每位顧客都能感受到那份用心。
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                我們與義大利、西班牙的頂級製鞋工坊合作，採用可持續來源的天然材料，在追求美麗的同時，也對地球負責。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <img src="/manus-storage/heels_01_5606e133.png" alt="ELARA craftsmanship" className="aspect-[3/4] object-cover" />
              <img src="/manus-storage/casual_04_53c51486.png" alt="ELARA design" className="aspect-[3/4] object-cover mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Values
            </p>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              我們的核心價值
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "卓越工藝",
                desc: "與世界頂級製鞋工坊合作，每一針每一線都代表對品質的堅持",
              },
              {
                icon: Heart,
                title: "女性賦能",
                desc: "設計讓女性感到自信與美麗的鞋履，支持每位女性的獨特個性",
              },
              {
                icon: Leaf,
                title: "永續發展",
                desc: "採用環保材料與可持續生產方式，對地球友善是我們的承諾",
              },
              {
                icon: Users,
                title: "社群連結",
                desc: "建立充滿活力的時尚社群，讓每位 ELARA 女性都能找到歸屬感",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "oklch(0.22 0.04 255)" }}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <h3
                  className="text-base font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ background: "oklch(0.22 0.04 255)" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "2018", label: "創立年份" },
              { num: "50,000+", label: "滿意顧客" },
              { num: "200+", label: "鞋款設計" },
              { num: "15+", label: "合作工坊" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p
                  className="text-4xl font-bold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.72 0.08 50)" }}
                >
                  {num}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Team
            </p>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              創辦團隊
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { name: "林雅婷", role: "創辦人 / 首席設計師", desc: "曾任職米蘭頂級時裝屋，擁有 15 年鞋履設計經驗" },
              { name: "陳美玲", role: "共同創辦人 / 品牌總監", desc: "前奢侈品牌行銷總監，致力於打造有溫度的品牌故事" },
              { name: "王思穎", role: "產品開發總監", desc: "材料科學背景，專注於永續材料研究與產品創新" },
            ].map(({ name, role, desc }) => (
              <div key={name} className="text-center">
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white"
                  style={{ background: "oklch(0.22 0.04 255)", fontFamily: "'Playfair Display', serif" }}
                >
                  {name[0]}
                </div>
                <h3
                  className="text-base font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
                >
                  {name}
                </h3>
                <p
                  className="text-xs mb-2 tracking-wide"
                  style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
                >
                  {role}
                </p>
                <p
                  className="text-sm"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="container text-center">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
          >
            準備好踏出您的風格宣言了嗎？
          </h2>
          <p
            className="text-base mb-8"
            style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
          >
            探索 ELARA 本季最新鞋款系列
          </p>
          <Link href="/casual">
            <button className="btn-primary px-10 py-4">探索鞋款</button>
          </Link>
        </div>
      </section>
    </div>
  );
}
