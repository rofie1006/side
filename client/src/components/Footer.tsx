// ELARA Footer — 深海軍藍底色
import { Link } from "wouter";
import { Instagram, Facebook, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "oklch(0.22 0.04 255)", color: "white" }}>
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/manus-storage/logo_caec3147.png"
              alt="ELARA"
              className="h-12 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
            >
              為懂得欣賞美的現代女性打造的精品鞋履品牌。每一雙鞋都是對品味與工藝的宣言。
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: MessageCircle, label: "LINE" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: "oklch(0.30 0.05 255)" }}
                >
                  <Icon size={16} style={{ color: "oklch(0.72 0.08 50)" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              商品分類
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/casual", label: "休閒鞋" },
                { href: "/running", label: "跑步鞋" },
                { href: "/heels", label: "高跟鞋" },
                { href: "/other", label: "其他類" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              顧客服務
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: "/about", label: "品牌故事" },
                { href: "/contact", label: "聯絡我們" },
                { href: "/line", label: "加入 LINE 群組" },
                { href: "/login", label: "會員登入" },
                { href: "/register", label: "立即註冊" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              聯絡資訊
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "oklch(0.72 0.08 50)" }} />
                <span className="text-sm" style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}>
                  台北市大安區忠孝東路四段 100 號
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="shrink-0" style={{ color: "oklch(0.72 0.08 50)" }} />
                <span className="text-sm" style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}>
                  02-2345-6789
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="shrink-0" style={{ color: "oklch(0.72 0.08 50)" }} />
                <span className="text-sm" style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}>
                  hello@elara.tw
                </span>
              </li>
            </ul>

            {/* LINE CTA */}
            <Link href="/line">
              <button
                className="mt-6 w-full py-2.5 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{
                  background: "#06C755",
                  color: "white",
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                <MessageCircle size={14} />
                加入 LINE 官方群組
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t"
        style={{ borderColor: "oklch(0.30 0.05 255)" }}
      >
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p
            className="text-xs"
            style={{ color: "oklch(0.55 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}
          >
            © 2025 ELARA. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ color: "oklch(0.55 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}
          >
            隱私政策 &nbsp;·&nbsp; 服務條款 &nbsp;·&nbsp; 退換貨政策
          </p>
        </div>
      </div>
    </footer>
  );
}
