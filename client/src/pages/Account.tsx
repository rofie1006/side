// Lumière 璀璨飾品 — Account Page
import { Link, useLocation } from 'wouter';
import { User, ShoppingBag, Heart, Settings, LogOut, Package } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function Account() {
  const { user, logout, isLoggedIn, items } = useCart();
  const [, navigate] = useLocation();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6] flex items-center justify-center px-4">
        <div className="text-center">
          <User size={48} className="mx-auto text-[#C9A84C]/40 mb-6" />
          <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light mb-3">請先登入</h2>
          <p className="text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light text-sm mb-8">登入後即可查看您的帳戶資訊</p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <button className="btn-gold px-8 py-3 text-sm tracking-widest font-['Noto_Sans_TC']">登入</button>
            </Link>
            <Link href="/register">
              <button className="btn-outline-gold px-8 py-3 text-sm tracking-widest font-['Noto_Sans_TC']">註冊</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    toast.success('已成功登出', {
      style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6]">
      {/* Header */}
      <div className="bg-[#2C1810] py-12 text-center">
        <div className="w-16 h-16 bg-[#C9A84C] rounded-full mx-auto flex items-center justify-center mb-4">
          <span className="text-[#2C1810] text-2xl font-['Cormorant_Garamond'] font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </span>
        </div>
        <h1 className="font-['Cormorant_Garamond'] text-3xl text-white font-light">
          {user?.name}
        </h1>
        <p className="text-white/50 text-sm font-['Noto_Sans_TC'] font-light mt-1">{user?.email}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <ShoppingBag size={22} />, title: '我的訂單', desc: '查看訂單狀態與歷史記錄', href: '/cart', count: null },
            { icon: <Package size={22} />, title: '購物車', desc: `目前有 ${items.length} 件商品`, href: '/cart', count: items.length },
            { icon: <Heart size={22} />, title: '收藏清單', desc: '您收藏的心愛商品', href: null, count: 0 },
            { icon: <User size={22} />, title: '個人資料', desc: '管理您的帳戶資訊', href: null, count: null },
            { icon: <Settings size={22} />, title: '帳戶設定', desc: '密碼與通知設定', href: null, count: null },
            { icon: <LogOut size={22} />, title: '登出', desc: '安全登出您的帳戶', href: null, count: null, action: handleLogout },
          ].map((item, i) => (
            <div
              key={i}
              onClick={item.action || (item.href ? () => navigate(item.href!) : undefined)}
              className={`bg-white p-6 border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-all group ${item.href || item.action ? 'cursor-pointer hover:shadow-md' : 'opacity-60'}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${item.title === '登出' ? 'bg-red-50 text-red-400 group-hover:bg-red-400 group-hover:text-white' : 'bg-[#C9A84C]/10 text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#2C1810]'}`}>
                {item.icon}
              </div>
              <div className="flex items-center justify-between">
                <h4 className="font-['Playfair_Display'] text-[#2C1810] text-base font-medium">{item.title}</h4>
                {item.count !== null && item.count > 0 && (
                  <span className="cart-badge">{item.count}</span>
                )}
              </div>
              <p className="text-xs text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
