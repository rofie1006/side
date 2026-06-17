// Lumière 璀璨飾品 — Contact Page
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('請填寫所有必填欄位');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    toast.success('訊息已送出！', {
      description: '我們將在 1-2 個工作天內回覆您。',
      duration: 4000,
      style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen page-enter pt-20">
      {/* Hero */}
      <section className="bg-[#2C1810] py-16 text-center">
        <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-3">Contact Us</div>
        <h1 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl text-white font-light">聯絡我們</h1>
        <div className="gold-divider mt-4 max-w-xs mx-auto">
          <span className="text-[#C9A84C] text-sm">◇</span>
        </div>
        <p className="text-white/60 text-sm font-['Noto_Sans_TC'] font-light mt-4 max-w-lg mx-auto px-4">
          有任何問題或需要珠寶諮詢，歡迎隨時與我們聯繫。我們的專業團隊將竭誠為您服務。
        </p>
      </section>

      <section className="py-16 bg-[#FDFAF6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-['Playfair_Display'] text-[#2C1810] text-xl font-medium mb-6">聯絡資訊</h2>
                <div className="space-y-5">
                  {[
                    {
                      icon: <MapPin size={18} />,
                      title: '門市地址',
                      content: '台北市大安區忠孝東路四段 123 號 3 樓',
                    },
                    {
                      icon: <Phone size={18} />,
                      title: '客服電話',
                      content: '(02) 2345-6789',
                    },
                    {
                      icon: <Mail size={18} />,
                      title: '電子郵件',
                      content: 'hello@lumiere-jewelry.tw',
                    },
                    {
                      icon: <Clock size={18} />,
                      title: '營業時間',
                      content: '週一至週五 10:00 - 20:00\n週六日 11:00 - 19:00',
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 border border-[#C9A84C]/30 rounded-full flex items-center justify-center text-[#C9A84C] flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs text-[#C9A84C] tracking-wider uppercase font-['Noto_Sans_TC'] mb-1">{item.title}</div>
                        <div className="text-sm text-[#2C1810]/70 font-['Noto_Sans_TC'] font-light whitespace-pre-line">{item.content}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-48 bg-[#F0EBE0] border border-[#C9A84C]/20 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={24} className="mx-auto text-[#C9A84C] mb-2" />
                  <p className="text-xs text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light">台北市大安區</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="font-['Playfair_Display'] text-[#2C1810] text-xl font-medium mb-6">傳送訊息</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">姓名 *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="您的姓名"
                      className="w-full px-4 py-3 border border-[#C9A84C]/20 bg-white text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">電子郵件 *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-[#C9A84C]/20 bg-white text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">主旨</label>
                  <select
                    value={form.subject}
                    onChange={update('subject')}
                    className="w-full px-4 py-3 border border-[#C9A84C]/20 bg-white text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors"
                  >
                    <option value="">請選擇主旨</option>
                    <option value="product">商品諮詢</option>
                    <option value="order">訂單查詢</option>
                    <option value="return">退換貨申請</option>
                    <option value="custom">客製化服務</option>
                    <option value="other">其他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#2C1810]/60 tracking-wider uppercase font-['Noto_Sans_TC'] mb-2">訊息內容 *</label>
                  <textarea
                    value={form.message}
                    onChange={update('message')}
                    rows={6}
                    placeholder="請詳細描述您的問題或需求..."
                    className="w-full px-4 py-3 border border-[#C9A84C]/20 bg-white text-sm text-[#2C1810] font-['Noto_Sans_TC'] font-light focus:outline-none focus:border-[#C9A84C] transition-colors placeholder:text-[#2C1810]/30 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold px-8 py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC'] flex items-center gap-2 disabled:opacity-60"
                >
                  {loading ? '傳送中...' : <><Send size={14} /> 傳送訊息</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
