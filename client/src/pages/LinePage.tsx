// ELARA LINE 群組頁
import { MessageCircle, Bell, Tag, Gift, Users, Star } from "lucide-react";

export default function LinePage() {
  return (
    <div className="min-h-screen pt-[72px]">
      {/* Hero */}
      <div
        className="relative py-24 flex items-center justify-center overflow-hidden"
        style={{ background: "#06C755" }}
      >
        <div className="text-center relative z-10 px-4">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(255,255,255,0.2)" }}
          >
            <MessageCircle size={48} className="text-white" />
          </div>
          <p
            className="text-sm tracking-[0.3em] uppercase mb-3 text-white/80"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Join Our Community
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            加入 ELARA LINE 群組
          </h1>
          <p
            className="text-lg text-white/90 max-w-lg mx-auto"
            style={{ fontFamily: "'Noto Sans TC', sans-serif" }}
          >
            與 50,000+ 位時尚女性一起，搶先獲得最新資訊與獨家優惠
          </p>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3"
              style={{ color: "#06C755", fontFamily: "'Montserrat', sans-serif" }}
            >
              Member Benefits
            </p>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              加入群組的好處
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Bell,
                title: "新品搶先知",
                desc: "每週新品上架通知，讓您永遠走在時尚最前端，不錯過任何心儀款式",
              },
              {
                icon: Tag,
                title: "獨家優惠碼",
                desc: "群組限定折扣碼，最高享 8 折優惠，定期發放限時特賣資訊",
              },
              {
                icon: Gift,
                title: "生日驚喜",
                desc: "生日當月加碼 9 折優惠，並有機會獲得神秘生日禮品",
              },
              {
                icon: Users,
                title: "時尚社群",
                desc: "與同好分享穿搭靈感，參與社群投票選出下季新款設計",
              },
              {
                icon: Star,
                title: "VIP 搶購",
                desc: "限量款式 VIP 優先購買資格，不再與心愛的鞋子擦身而過",
              },
              {
                icon: MessageCircle,
                title: "即時客服",
                desc: "透過 LINE 直接與客服溝通，商品諮詢、訂單查詢一鍵解決",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 border transition-all hover:shadow-md"
                style={{ borderColor: "oklch(0.90 0.005 80)" }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ background: "#06C755" + "20" }}
                >
                  <Icon size={20} style={{ color: "#06C755" }} />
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

      {/* QR Code & CTA */}
      <section className="py-20" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="container">
          <div className="max-w-lg mx-auto text-center">
            {/* QR Code Placeholder */}
            <div
              className="w-48 h-48 mx-auto mb-8 flex items-center justify-center border-4"
              style={{ borderColor: "#06C755" }}
            >
              <div className="text-center">
                <MessageCircle size={48} style={{ color: "#06C755" }} className="mx-auto mb-2" />
                <p
                  className="text-xs"
                  style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.52 0.015 60)" }}
                >
                  掃描 QR Code
                </p>
              </div>
            </div>

            <h2
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              立即加入，免費獲得
              <span style={{ color: "#06C755" }}> 9 折優惠碼</span>
            </h2>
            <p
              className="text-sm mb-8"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              掃描上方 QR Code 或點擊按鈕加入 ELARA LINE 官方群組，加入後立即獲得首購 9 折優惠碼
            </p>

            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 text-sm font-bold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "#06C755", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              <MessageCircle size={18} />
              加入 LINE 群組
            </a>

            <p
              className="text-xs mt-4"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.65 0.01 60)" }}
            >
              LINE ID：@elara_shoes &nbsp;·&nbsp; 已有 50,000+ 位成員
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16" style={{ background: "oklch(0.22 0.04 255)" }}>
        <div className="container">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { num: "50,000+", label: "群組成員" },
              { num: "每週", label: "新品通知" },
              { num: "最高 8 折", label: "群組專屬折扣" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#06C755" }}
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
    </div>
  );
}
