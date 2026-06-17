// ELARA 會員帳號頁
import { Link, useLocation } from "wouter";
import { User, ShoppingBag, Heart, LogOut, Settings, Gift } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export default function AccountPage() {
  const { user, isLoggedIn, logout } = useAuth();
  const [, navigate] = useLocation();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center" style={{ background: "oklch(0.98 0.003 80)" }}>
        <div className="text-center">
          <User size={48} className="mx-auto mb-4" style={{ color: "oklch(0.72 0.08 50)" }} />
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}>
            請先登入
          </h2>
          <p className="text-sm mb-6" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}>
            登入後即可查看您的帳號資訊
          </p>
          <Link href="/login">
            <button className="btn-primary px-8 py-3">前往登入</button>
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    toast.success("已成功登出");
    navigate("/");
  };

  return (
    <div className="min-h-screen pt-[72px]" style={{ background: "oklch(0.98 0.003 80)" }}>
      {/* Header */}
      <div style={{ background: "oklch(0.22 0.04 255)" }} className="py-12">
        <div className="container flex items-center gap-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
            style={{ background: "oklch(0.72 0.08 50)", fontFamily: "'Playfair Display', serif", color: "oklch(0.15 0.02 50)" }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}>
              Welcome Back
            </p>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              {user?.name}
            </h1>
            <p className="text-sm" style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Montserrat', sans-serif" }}>
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: ShoppingBag, title: "我的訂單", desc: "查看訂單狀態與歷史記錄", href: "#", count: "0 筆" },
            { icon: Heart, title: "願望清單", desc: "已收藏的心儀商品", href: "#", count: "0 件" },
            { icon: Gift, title: "會員積分", desc: "累計積分與兌換好禮", href: "#", count: "0 點" },
          ].map(({ icon: Icon, title, desc, href, count }) => (
            <div key={title} className="bg-white p-6 border hover:shadow-md transition-shadow" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "oklch(0.22 0.04 255 / 0.08)" }}>
                  <Icon size={18} style={{ color: "oklch(0.22 0.04 255)" }} />
                </div>
                <span className="text-sm font-bold" style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.72 0.08 50)" }}>
                  {count}
                </span>
              </div>
              <h3 className="text-base font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}>
                {title}
              </h3>
              <p className="text-sm" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Account Settings */}
        <div className="mt-6 bg-white border" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
          <div className="p-5 border-b" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
            <h2 className="text-base font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}>
              帳號設定
            </h2>
          </div>
          <div className="divide-y" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
            {[
              { icon: User, label: "個人資料", desc: "修改姓名、電話等基本資料" },
              { icon: Settings, label: "安全設定", desc: "更改密碼與登入設定" },
            ].map(({ icon: Icon, label, desc }) => (
              <button
                key={label}
                className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors text-left"
                onClick={() => toast.info("功能開發中，敬請期待")}
              >
                <Icon size={18} style={{ color: "oklch(0.52 0.015 60)" }} />
                <div>
                  <p className="text-sm font-medium" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}>
                    {label}
                  </p>
                  <p className="text-xs" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}>
                    {desc}
                  </p>
                </div>
              </button>
            ))}
            <button
              className="w-full flex items-center gap-4 p-5 hover:bg-red-50 transition-colors text-left"
              onClick={handleLogout}
            >
              <LogOut size={18} style={{ color: "oklch(0.577 0.245 27.325)" }} />
              <div>
                <p className="text-sm font-medium" style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.577 0.245 27.325)" }}>
                  登出帳號
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
