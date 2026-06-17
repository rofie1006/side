// ELARA 登入頁
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("請填寫所有欄位");
      return;
    }
    setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) {
      toast.success("登入成功！歡迎回來 ✨");
      navigate("/");
    } else {
      toast.error("登入失敗，請檢查帳號密碼");
    }
  };

  return (
    <div
      className="min-h-screen pt-[72px] flex items-center justify-center"
      style={{ background: "oklch(0.98 0.003 80)" }}
    >
      <div className="w-full max-w-md mx-4">
        {/* Card */}
        <div className="bg-white shadow-lg p-8 md:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <img
              src="/manus-storage/logo_caec3147.png"
              alt="ELARA"
              className="h-12 w-auto object-contain mx-auto mb-4"
            />
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              會員登入
            </h1>
            <p
              className="text-sm mt-1"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              歡迎回到 ELARA 精品鞋履
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-xs font-semibold tracking-wide uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                電子郵件
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border text-sm outline-none transition-colors"
                style={{
                  borderColor: "oklch(0.85 0.005 80)",
                  fontFamily: "'Montserrat', sans-serif",
                  color: "oklch(0.18 0.01 60)",
                }}
                placeholder="your@email.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold tracking-wide uppercase mb-2"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.35 0.01 60)" }}
              >
                密碼
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border text-sm outline-none transition-colors"
                  style={{
                    borderColor: "oklch(0.85 0.005 80)",
                    fontFamily: "'Montserrat', sans-serif",
                    color: "oklch(0.18 0.01 60)",
                  }}
                  placeholder="••••••••"
                  autoComplete="current-password"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[oklch(0.22_0.04_255)]" />
                <span className="text-xs" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}>
                  記住我
                </span>
              </label>
              <button
                type="button"
                className="text-xs hover:underline"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.72 0.08 50)" }}
              >
                忘記密碼？
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                <>
                  <LogIn size={14} />
                  登入
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p
              className="text-sm"
              style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              還沒有帳號？{" "}
              <Link href="/register">
                <span
                  className="font-semibold hover:underline cursor-pointer"
                  style={{ color: "oklch(0.22 0.04 255)" }}
                >
                  立即註冊
                </span>
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "oklch(0.90 0.005 80)" }} />
            </div>
            <div className="relative flex justify-center">
              <span
                className="px-3 bg-white text-xs"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.65 0.01 60)" }}
              >
                或
              </span>
            </div>
          </div>

          {/* LINE Login */}
          <button
            className="w-full py-3 flex items-center justify-center gap-3 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: "#06C755", color: "white", fontFamily: "'Montserrat', sans-serif" }}
            onClick={() => toast.info("LINE 登入功能即將推出")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
            使用 LINE 登入
          </button>
        </div>
      </div>
    </div>
  );
}
