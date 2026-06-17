// Lumière 璀璨飾品 — About Page
import { Shield, Award, Heart, Users } from 'lucide-react';
import { Link } from 'wouter';

export default function About() {
  return (
    <div className="min-h-screen page-enter pt-20">
      {/* Hero */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src="/manus-storage/about_banner_7170ce3b.png"
          alt="About Lumière"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2C1810]/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-3">About Us</div>
          <h1 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl text-white font-light">公司簡介</h1>
          <div className="gold-divider mt-4 max-w-xs">
            <span className="text-[#C9A84C] text-sm">◇</span>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-[#FDFAF6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-4">Our Story</div>
              <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2C1810] font-light mb-6">
                光芒，從這裡開始
              </h2>
              <div className="space-y-4 text-[#2C1810]/70 font-['Noto_Sans_TC'] font-light leading-relaxed text-sm">
                <p>
                  Lumière（法文「光芒」）成立於 2010 年，由一群對珠寶藝術充滿熱情的工匠與設計師共同創立。
                  我們相信，每一件飾品都應該是藝術品，每一位女性都值得擁有屬於她的光芒。
                </p>
                <p>
                  從台北的小工作室起步，我們以手工製作為核心，嚴選全球頂級材料——
                  包括 GIA 認證鑽石、天然淡水珍珠、18K 黃金與玫瑰金，
                  以及施華洛世奇水晶，打造出每一件令人心動的作品。
                </p>
                <p>
                  十餘年來，Lumière 已服務超過 50,000 位顧客，
                  成為台灣最受信賴的精品飾品品牌之一。
                  我們的每件作品都附有品質保證書，讓您安心購買、放心佩戴。
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/manus-storage/category_banner_necklace_99486f48.png"
                alt="Lumière Craftsmanship"
                className="w-full aspect-[4/3] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#C9A84C] p-6 shadow-xl hidden sm:block">
                <div className="font-['Cormorant_Garamond'] text-4xl text-[#2C1810] font-semibold">14+</div>
                <div className="text-[#2C1810] text-xs tracking-wider font-['Noto_Sans_TC'] mt-1">年品牌歷史</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-3">Our Values</div>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2C1810] font-light">品牌核心價值</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Award size={28} />, title: '卓越工藝', desc: '每件飾品由資深工匠手工製作，精益求精，追求完美。' },
              { icon: <Shield size={28} />, title: '品質保證', desc: '嚴選頂級材料，所有商品均附品質保證書與原廠保固。' },
              { icon: <Heart size={28} />, title: '用心服務', desc: '以顧客為中心，提供專業的珠寶諮詢與售後服務。' },
              { icon: <Users size={28} />, title: '永續發展', desc: '採用道德採購原則，關注環境與社會責任。' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 border border-[#C9A84C]/15 hover:border-[#C9A84C]/40 transition-colors group">
                <div className="w-14 h-14 mx-auto mb-5 border border-[#C9A84C]/30 rounded-full flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#2C1810] transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="font-['Playfair_Display'] text-[#2C1810] text-base font-medium mb-3">{item.title}</h4>
                <p className="text-xs text-[#2C1810]/55 font-['Noto_Sans_TC'] font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#2C1810]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { num: '50,000+', label: '滿意顧客' },
              { num: '500+', label: '精選商品' },
              { num: '14', label: '年品牌歷史' },
              { num: '98%', label: '顧客好評率' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-['Cormorant_Garamond'] text-4xl text-[#C9A84C] font-semibold mb-2">{stat.num}</div>
                <div className="text-white/60 text-xs tracking-wider font-['Noto_Sans_TC'] font-light">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#FDFAF6] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light mb-4">
            開始您的 Lumière 之旅
          </h2>
          <p className="text-[#2C1810]/60 font-['Noto_Sans_TC'] font-light text-sm mb-8">
            探索我們的精選系列，找到屬於您的那件完美飾品。
          </p>
          <Link href="/necklaces">
            <button className="btn-gold px-10 py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC']">
              立即選購
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
