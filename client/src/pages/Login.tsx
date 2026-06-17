// Lumière 璀璨飾品 — Login Page
import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useCart();
  const [, navigate] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('請填寫所有欄位');
      return;
    }
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      toast.success('登入成功！歡迎回來', {
        style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
      });
      navigate('/');
    } else {
      toast.error('帳號或密碼錯誤，請重試。', {
        description: '如尚未註冊，請先建立帳號。',
      });
    }
  };

  return (
    <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/">
            <div className="inline-block">
              <div className="font-['Cormorant_Garamond'] text-3xl text-[#C9A84C] tracking-widest">Lumière</div>
              <div className="text-[9px] tracking-[0.4em] text-[#C9A84C]/60 uppercase">璀璨飾品</div>
            </div>
          </Link>
          <div className="gold-divider mt-4 max-w-xs mx-auto">
            <span className="text-[#C9A84C] text-sm">◇</span>
          </div>
          <h1 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light mt-6">會員登入</h1>
          <p className="text-sm text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light mt-2">
            登入您的帳號，享受專屬會員優惠
          </p>
        </div>

        {/* Form */}
        <div className="bg-white p-8 shadow-sm border border-[#C9A84C]/10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">
                電子郵件
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-[#C9A84C]/20 bg-[#FDFAF6] text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">
                密碼
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-[#C9A84C]/20 bg-[#FDFAF6] text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#2C1810]/40 hover:text-[#C9A84C] transition-colors"
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC'] disabled:opacity-60"
            >
              {loading ? '登入中...' : '登入'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#C9A84C]/10 text-center">
            <p className="text-sm text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light">
              還沒有帳號？{' '}
              <Link href="/register">
                <span className="text-[#C9A84C] hover:text-[#2C1810] transition-colors cursor-pointer font-medium">
                  立即註冊
                </span>
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[#2C1810]/35 font-['Noto_Sans_TC'] font-light mt-6">
          登入即表示您同意我們的服務條款與隱私政策
        </p>
      </div>
    </div>
  );
}
