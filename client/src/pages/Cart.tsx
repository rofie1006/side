// Lumière 璀璨飾品 — Cart Page
import { Link } from 'wouter';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  const shipping = totalPrice >= 3000 ? 0 : 150;
  const finalTotal = totalPrice + shipping;

  const handleCheckout = () => {
    toast.success('感謝您的訂購！', {
      description: '此為展示版本，實際付款功能即將推出。',
      duration: 4000,
      style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
    });
  };

  return (
    <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6]">
      {/* Header */}
      <div className="bg-white border-b border-[#C9A84C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-2">Shopping Cart</div>
          <h1 className="font-['Cormorant_Garamond'] text-4xl text-[#2C1810] font-light">
            購物車 {totalItems > 0 && <span className="text-[#C9A84C]">({totalItems})</span>}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag size={48} className="mx-auto text-[#C9A84C]/40 mb-6" />
            <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light mb-3">購物車是空的</h2>
            <p className="text-[#2C1810]/50 font-['Noto_Sans_TC'] font-light text-sm mb-8">
              去探索我們的精美飾品系列吧！
            </p>
            <Link href="/necklaces">
              <button className="btn-gold px-10 py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC']">
                開始選購
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="bg-white p-4 sm:p-6 flex gap-4 sm:gap-6 shadow-sm hover:shadow-md transition-shadow">
                  <Link href={`/product/${product.id}`}>
                    <div className="w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0 overflow-hidden bg-[#F9F6F0] cursor-pointer">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[10px] text-[#C9A84C] tracking-wider uppercase font-['Noto_Sans_TC'] mb-0.5">
                          {product.nameEn}
                        </div>
                        <Link href={`/product/${product.id}`}>
                          <h3 className="font-['Playfair_Display'] text-[#2C1810] text-sm font-medium hover:text-[#C9A84C] transition-colors cursor-pointer">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-[10px] text-[#2C1810]/45 font-['Noto_Sans_TC'] font-light mt-1 truncate">
                          {product.material}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-[#2C1810]/30 hover:text-red-400 transition-colors flex-shrink-0"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center border border-[#C9A84C]/25">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
                        >
                          <Minus size={11} className="text-[#2C1810]" />
                        </button>
                        <span className="w-8 text-center text-xs font-['Noto_Sans_TC'] text-[#2C1810]">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
                        >
                          <Plus size={11} className="text-[#2C1810]" />
                        </button>
                      </div>
                      {/* Subtotal */}
                      <div className="font-['Cormorant_Garamond'] text-lg text-[#C9A84C] font-semibold">
                        NT$ {(product.price * quantity).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 shadow-sm sticky top-28">
                <h2 className="font-['Playfair_Display'] text-[#2C1810] text-lg font-medium mb-6 pb-4 border-b border-[#C9A84C]/15">
                  訂單摘要
                </h2>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm font-['Noto_Sans_TC']">
                    <span className="text-[#2C1810]/60 font-light">商品小計</span>
                    <span className="text-[#2C1810]">NT$ {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-['Noto_Sans_TC']">
                    <span className="text-[#2C1810]/60 font-light">運費</span>
                    <span className={shipping === 0 ? 'text-green-600 font-medium' : 'text-[#2C1810]'}>
                      {shipping === 0 ? '免費' : `NT$ ${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <div className="text-xs text-[#C9A84C] font-['Noto_Sans_TC'] font-light">
                      再消費 NT$ {(3000 - totalPrice).toLocaleString()} 即享免運
                    </div>
                  )}
                </div>
                <div className="border-t border-[#C9A84C]/15 pt-4 mb-6">
                  <div className="flex justify-between items-baseline">
                    <span className="font-['Playfair_Display'] text-[#2C1810] font-medium">總計</span>
                    <span className="font-['Cormorant_Garamond'] text-2xl text-[#C9A84C] font-semibold">
                      NT$ {finalTotal.toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="btn-gold w-full py-4 text-sm tracking-widest uppercase font-['Noto_Sans_TC'] flex items-center justify-center gap-2"
                >
                  前往結帳 <ArrowRight size={15} />
                </button>
                <Link href="/necklaces">
                  <button className="w-full mt-3 py-3 text-xs text-[#2C1810]/50 hover:text-[#C9A84C] transition-colors font-['Noto_Sans_TC'] tracking-wide">
                    繼續購物
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
