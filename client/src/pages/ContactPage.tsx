// ELARA 聯絡我們頁
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("請填寫所有必填欄位");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success("訊息已送出！", { description: "我們將在 1-2 個工作天內回覆您" });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Banner */}
      <div
        className="relative h-56 flex items-end overflow-hidden"
        style={{ background: "oklch(0.22 0.04 255)" }}
      >
        <div className="container relative z-10 pb-10">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-2"
            style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
          >
            Get in Touch
          </p>
          <h1
            className="text-4xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            聯絡我們
          </h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              我們很樂意為您服務
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              無論是商品諮詢、訂單問題還是合作洽談，請隨時聯繫我們。我們的客服團隊將在最短時間內回覆您。
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, title: "門市地址", content: "台北市大安區忠孝東路四段 100 號 2F" },
                { icon: Phone, title: "客服電話", content: "02-2345-6789" },
                { icon: Mail, title: "電子郵件", content: "hello@elara.tw" },
                { icon: Clock, title: "服務時間", content: "週一至週五 10:00 - 19:00\n週六 11:00 - 18:00" },
              ].map(({ icon: Icon, title, content }) => (
                <div key={title} className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.22 0.04 255 / 0.08)" }}
                  >
                    <Icon size={16} style={{ color: "oklch(0.22 0.04 255)" }} />
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold tracking-wide uppercase mb-1"
                      style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.72 0.08 50)" }}
                    >
                      {title}
                    </p>
                    <p
                      className="text-sm whitespace-pre-line"
                      style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.35 0.01 60)" }}
                    >
                      {content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* LINE */}
            <div
              className="mt-8 p-5 flex items-center gap-4"
              style={{ background: "#06C755" }}
            >
              <MessageCircle size={28} className="text-white shrink-0" />
              <div>
                <p className="text-white font-bold text-sm" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                  加入 LINE 官方帳號
                </p>
                <p className="text-white/80 text-xs mt-0.5" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                  即時諮詢、優先獲得新品資訊
                </p>
              </div>
              <a
                href="https://line.me"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto px-4 py-2 bg-white text-xs font-bold shrink-0 transition-opacity hover:opacity-80"
                style={{ color: "#06C755", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}
              >
                加入
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              傳送訊息
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-xs font-semibold tracking-wide uppercase mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
                  >
                    姓名 *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border text-sm outline-none focus:border-navy transition-colors"
                    style={{
                      borderColor: "oklch(0.85 0.005 80)",
                      fontFamily: "'Noto Sans TC', sans-serif",
                      color: "oklch(0.18 0.01 60)",
                    }}
                    placeholder="您的姓名"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold tracking-wide uppercase mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
                  >
                    電子郵件 *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 border text-sm outline-none focus:border-navy transition-colors"
                    style={{
                      borderColor: "oklch(0.85 0.005 80)",
                      fontFamily: "'Montserrat', sans-serif",
                      color: "oklch(0.18 0.01 60)",
                    }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-xs font-semibold tracking-wide uppercase mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
                >
                  主旨
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 border text-sm outline-none focus:border-navy transition-colors"
                  style={{
                    borderColor: "oklch(0.85 0.005 80)",
                    fontFamily: "'Noto Sans TC', sans-serif",
                    color: "oklch(0.18 0.01 60)",
                  }}
                  placeholder="訊息主旨"
                />
              </div>
              <div>
                <label
                  className="block text-xs font-semibold tracking-wide uppercase mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
                >
                  訊息內容 *
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border text-sm outline-none focus:border-navy transition-colors resize-none"
                  style={{
                    borderColor: "oklch(0.85 0.005 80)",
                    fontFamily: "'Noto Sans TC', sans-serif",
                    color: "oklch(0.18 0.01 60)",
                  }}
                  placeholder="請輸入您的訊息..."
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                    送出中...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    送出訊息
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
