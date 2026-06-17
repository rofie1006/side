// ELARA Navbar — 深海軍藍 + 玫瑰金品牌導航
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, User, Menu, X, Search, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [location] = useLocation();
  const { totalItems } = useCart();
  const { isLoggedIn, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinks = [
    { href: "/", label: "首頁" },
    { href: "/about", label: "品牌故事" },
    { href: "/casual", label: "休閒鞋" },
    { href: "/running", label: "跑步鞋" },
    { href: "/heels", label: "高跟鞋" },
    { href: "/other", label: "其他類" },
    { href: "/contact", label: "聯絡我們" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-white/95 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        {/* Top bar */}
        <div
          className="text-center py-2 text-xs font-medium tracking-widest uppercase"
          style={{
            background: "oklch(0.22 0.04 255)",
            color: "white",
            fontFamily: "'Montserrat', sans-serif",
          }}
        >
          免費配送 NT$3,000 以上訂單 &nbsp;|&nbsp; 30 天無憂退換貨
        </div>

        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 group">
                <img
                  src="/manus-storage/logo_caec3147.png"
                  alt="ELARA Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`nav-link ${isActive(link.href) ? "active" : ""}`}
                    style={{
                      color: scrolled
                        ? "oklch(0.18 0.01 60)"
                        : location === "/"
                        ? "white"
                        : "oklch(0.18 0.01 60)",
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                className="p-2 rounded-full hover:bg-black/5 transition-colors"
                aria-label="搜尋"
                style={{ color: scrolled || location !== "/" ? "oklch(0.18 0.01 60)" : "white" }}
              >
                <Search size={18} />
              </button>
              <Link href={isLoggedIn ? "/account" : "/login"}>
                <button
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                  aria-label="會員"
                  style={{ color: scrolled || location !== "/" ? "oklch(0.18 0.01 60)" : "white" }}
                >
                  <User size={18} />
                </button>
              </Link>
              <button
                className="p-2 rounded-full hover:bg-black/5 transition-colors relative"
                onClick={() => setCartOpen(true)}
                aria-label="購物車"
                style={{ color: scrolled || location !== "/" ? "oklch(0.18 0.01 60)" : "white" }}
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center font-bold"
                    style={{ background: "oklch(0.72 0.08 50)", color: "oklch(0.15 0.02 50)", fontSize: "0.6rem" }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                className="lg:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="選單"
                style={{ color: scrolled || location !== "/" ? "oklch(0.18 0.01 60)" : "white" }}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
            <nav className="container py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="block py-3 px-2 text-sm font-medium border-b transition-colors hover:text-[oklch(0.22_0.04_255)]"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      borderColor: "oklch(0.95 0.003 80)",
                      color: isActive(link.href) ? "oklch(0.22 0.04 255)" : "oklch(0.18 0.01 60)",
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-2 flex gap-3">
                <Link href="/login">
                  <button className="btn-primary text-xs py-2 px-4">
                    {isLoggedIn ? `${user?.name}` : "登入 / 註冊"}
                  </button>
                </Link>
                <Link href="/line">
                  <button
                    className="text-xs py-2 px-4 font-semibold border"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      borderColor: "#06C755",
                      color: "#06C755",
                    }}
                  >
                    LINE 群組
                  </button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
