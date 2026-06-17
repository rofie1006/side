// Lumière 璀璨飾品 — Register Page
import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const { register } = useCart();
  const [, navigate] = useLocation();

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error('請填寫所有必填欄位');
      return;
    }
    if (form.password !== form.confirm) {
      toast.error('兩次密碼輸入不一致');
      return;
    }
    if (form.password.length < 6) {
      toast.error('密碼至少需要 6 個字元');
      return;
    }
    if (!agreed) {
      toast.error('請同意服務條款與隱私政策');
      return;
    }
    setLoading(true);
    const success = await register(form.name, form.email, form.password, form.phone);
    setLoading(false);
    if (success) {
      toast.success('註冊成功！歡迎加入 Lumière', {
        style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
      });
      navigate('/');
    } else {
      toast.error('此電子郵件已被註冊，請直接登入。');
    }
  };

  const fields = [
    { key: 'name', label: '姓名', icon: <User size={15} />, type: 'text', placeholder: '您的姓名', required: true },
    { key: 'email', label: '電子郵件', icon: <Mail size={15} />, type: 'email', placeholder: 'your@email.com', required: true },
    { key: 'phone', label: '手機號碼（選填）', icon: <Phone size={15} />, type: 'tel', placeholder: '09XX-XXX-XXX', required: false },
  ];

  return (
    <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6] flex items-center justify-center px-4 py-12">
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
          <h1 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light mt-6">建立帳號</h1>
          <p className="text-sm text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light mt-2">
            加入 Lumière，享受專屬會員優惠與服務
          </p>
        </div>

        <div className="bg-white p-8 shadow-sm border border-[#C9A84C]/10">
          <form onSubmit={handleSubmit} className="space-y-5">
            {fields.map(f => (
              <div key={f.key}>
                <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">
                  {f.label}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A84C]/60">{f.icon}</span>
                  <input
                    type={f.type}
                    value={form[f.key as keyof typeof form]}
                    onChange={update(f.key)}
                    placeholder={f.placeholder}
                    required={f.required}
                    className="w-full pl-10 pr-4 py-3 border border-[#C9A84C]/20 bg-[#FDFAF6] text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                  />
                </div>
              </div>
            ))}

            {/* Password */}
            <div>
              <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">
                密碼
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={update('password')}
                  placeholder="至少 6 個字元"
                  required
                  className="w-full pl-10 pr-10 py-3 border border-[#C9A84C]/20 bg-[#FDFAF6] text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#2C1810]/40 hover:text-[#C9A84C] transition-colors">
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">
                確認密碼
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.confirm}
                  onChange={update('confirm')}
                  placeholder="再次輸入密碼"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-[#C9A84C]/20 bg-[#FDFAF6] text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                />
              </div>
            </div>

            {/* Agreement */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-0.5 accent-[#C9A84C]"
              />
              <span className="text-xs text-[#2C1810]/55 font-['Noto_Sans_TC'] font-light leading-relaxed">
                我已閱讀並同意 Lumière 的
                <span className="text-[#C9A84C] mx-1 cursor-pointer hover:underline">服務條款</span>
                與
                <span className="text-[#C9A84C] mx-1 cursor-pointer hover:underline">隱私政策</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC'] disabled:opacity-60"
            >
              {loading ? '建立中...' : '建立帳號'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#C9A84C]/10 text-center">
            <p className="text-sm text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light">
              已有帳號？{' '}
              <Link href="/login">
                <span className="text-[#C9A84C] hover:text-[#2C1810] transition-colors cursor-pointer font-medium">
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
