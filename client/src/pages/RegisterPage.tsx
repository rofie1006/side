// ELARA 會員註冊頁
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, UserPlus, Check } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error("請填寫所有必填欄位");
      return;
    }
    if (form.password !== form.confirm) {
      toast.error("兩次密碼不一致");
      return;
    }
    if (form.password.length < 6) {
      toast.error("密碼至少需要 6 個字元");
      return;
    }
    if (!agree) {
      toast.error("請同意服務條款與隱私政策");
      return;
    }
    setLoading(true);
    const ok = await register(form.name, form.email, form.password);
    setLoading(false);
    if (ok) {
      toast.success("註冊成功！歡迎加入 ELARA ✨");
      navigate("/");
    }
  };

  const benefits = [
    "優先獲得新品上市通知",
    "會員專屬折扣與優惠",
    "積分累計兌換好禮",
    "生日驚喜禮遇",
  ];

  return (
    <div
      className="min-h-screen pt-[72px] flex items-center justify-center py-12"
      style={{ background: "oklch(0.98 0.003 80)" }}
    >
      <div className="w-full max-w-4xl mx-4 grid md:grid-cols-2 gap-0 shadow-lg overflow-hidden">
        {/* Left: Benefits */}
        <div
          className="p-10 flex flex-col justify-center hidden md:flex"
          style={{ background: "oklch(0.22 0.04 255)" }}
        >
          <img
            src="/manus-storage/logo_caec3147.png"
            alt="ELARA"
            className="h-10 w-auto object-contain mb-8 brightness-0 invert"
          />
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            加入 ELARA，
            <br />
            享受專屬禮遇
          </h2>
          <p
            className="text-sm mb-8"
            style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
          >
            成為 ELARA 會員，解鎖專屬優惠與個人化服務
          </p>
          <ul className="space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "oklch(0.72 0.08 50)" }}
                >
                  <Check size={10} style={{ color: "oklch(0.15 0.02 50)" }} />
                </div>
                <span
                  className="text-sm"
                  style={{ color: "oklch(0.85 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
                >
                  {b}
                </span>
              </li>
            ))}
          </ul>
          <img
            src="/manus-storage/heels_02_9914cf1f.png"
            alt="ELARA shoes"
            className="mt-8 w-full aspect-video object-cover opacity-60"
          />
        </div>

        {/* Right: Form */}
        <div className="bg-white p-8 md:p-10">
          <div className="text-center mb-8">
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              建立帳號
            </h1>
            <p
              className="text-sm mt-1"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              免費加入，立即享受會員福利
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "姓名", key: "name", type: "text", placeholder: "您的姓名", autoComplete: "name" },
              { label: "電子郵件", key: "email", type: "email", placeholder: "your@email.com", autoComplete: "email" },
            ].map(({ label, key, type, placeholder, autoComplete }) => (
              <div key={key}>
                <label
                  className="block text-xs font-semibold tracking-wide uppercase mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
                >
                  {label} *
                </label>
                <input
                  type={type}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full px-4 py-3 border text-sm outline-none transition-colors"
                  style={{
                    borderColor: "oklch(0.85 0.005 80)",
                    fontFamily: key === "email" ? "'Montserrat', sans-serif" : "'Noto Sans TC', sans-serif",
                    color: "oklch(0.18 0.01 60)",
                  }}
                  placeholder={placeholder}
                  autoComplete={autoComplete}
                />
              </div>
            ))}

            {/* Password */}
            <div>
              <label
                className="block text-xs font-semibold tracking-wide uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                密碼 *
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-4 py-3 pr-12 border text-sm outline-none transition-colors"
                  style={{
                    borderColor: "oklch(0.85 0.005 80)",
                    fontFamily: "'Montserrat', sans-serif",
                    color: "oklch(0.18 0.01 60)",
                  }}
                  placeholder="至少 6 個字元"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  onClick={() => setShowPw(!showPw)}
                  style={{ color: "oklch(0.52 0.015 60)" }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-semibold tracking-wide uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                確認密碼 *
              </label>
              <input
                type="password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                className="w-full px-4 py-3 border text-sm outline-none transition-colors"
                style={{
                  borderColor: form.confirm && form.confirm !== form.password ? "oklch(0.577 0.245 27.325)" : "oklch(0.85 0.005 80)",
                  fontFamily: "'Montserrat', sans-serif",
                  color: "oklch(0.18 0.01 60)",
                }}
                placeholder="再次輸入密碼"
                autoComplete="new-password"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[oklch(0.22_0.04_255)]"
              />
              <span
                className="text-xs leading-relaxed"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
              >
                我同意 ELARA 的{" "}
                <span className="underline cursor-pointer" style={{ color: "oklch(0.22 0.04 255)" }}>
                  服務條款
                </span>{" "}
                與{" "}
                <span className="underline cursor-pointer" style={{ color: "oklch(0.22 0.04 255)" }}>
                  隱私政策
                </span>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                <>
                  <UserPlus size={14} />
                  立即註冊
                </>
              )}
            </button>
          </form>

          <div className="mt-5 text-center">
            <p
              className="text-sm"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              已有帳號？{" "}
              <Link href="/login">
                <span
                  className="font-semibold hover:underline cursor-pointer"
                  style={{ color: "oklch(0.22 0.04 255)" }}
                >
                  立即登入
                </span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
