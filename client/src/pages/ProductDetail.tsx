// Lumière 璀璨飾品 — Product Detail Page
import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { ShoppingCart, Heart, Share2, ChevronRight, Star, Shield, Truck, RefreshCw, Minus, Plus } from 'lucide-react';
import { getProductById, products } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import ProductCard from '@/components/ProductCard';
import { toast } from 'sonner';

export default function ProductDetail() {
  const [, params] = useRoute('/product/:id');
  const product = getProductById(params?.id || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-[#FDFAF6]">
        <div className="text-center">
          <div className="text-[#C9A84C] text-5xl mb-4">◇</div>
          <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] mb-4">商品不存在</h2>
          <Link href="/">
            <button className="btn-gold px-8 py-3 text-sm tracking-widest font-['Noto_Sans_TC']">
              返回首頁
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryPath = product.category === 'necklace' ? '/necklaces'
    : product.category === 'bracelet' ? '/bracelets'
    : product.category === 'earring' ? '/earrings' : '/others';
  const categoryName = product.category === 'necklace' ? '項鍊'
    : product.category === 'bracelet' ? '手鍊'
    : product.category === 'earring' ? '耳環' : '其它類';

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('已加入購物車！', {
      description: `${product.name} × ${quantity}`,
      duration: 3000,
      style: { background: '#FDFAF6', border: '1px solid #C9A84C', color: '#2C1810' },
    });
  };

  return (
    <div className="min-h-screen page-enter pt-20 bg-[#FDFAF6]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-[#2C1810]/50 font-['Noto_Sans_TC']">
            <Link href="/"><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">首頁</span></Link>
            <ChevronRight size={12} />
            <Link href={categoryPath}><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">{categoryName}</span></Link>
            <ChevronRight size={12} />
            <span className="text-[#2C1810]/80">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Main */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square bg-white overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 bg-[#C9A84C] text-[#2C1810] text-xs font-['Noto_Sans_TC'] font-semibold tracking-wider">NEW</span>
                )}
                {product.isBestseller && (
                  <span className="px-3 py-1 bg-[#2C1810] text-[#C9A84C] text-xs font-['Noto_Sans_TC'] font-semibold tracking-wider">熱銷</span>
                )}
              </div>
              {/* Wishlist */}
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md ${wishlisted ? 'bg-red-500 text-white' : 'bg-white text-[#2C1810] hover:text-red-400'}`}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <div className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-['Noto_Sans_TC'] mb-2">
                {product.nameEn}
              </div>
              <h1 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl text-[#2C1810] font-light mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={13} className="text-[#C9A84C] fill-[#C9A84C]" />
                  ))}
                </div>
                <span className="text-xs text-[#2C1810]/50 font-['Noto_Sans_TC']">(128 則評價)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-[#C9A84C]/15">
                <span className="font-['Cormorant_Garamond'] text-3xl text-[#C9A84C] font-semibold">
                  NT$ {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#2C1810]/40 line-through font-['Noto_Sans_TC']">
                    NT$ {product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-2 py-0.5 bg-red-50 text-red-500 text-xs font-['Noto_Sans_TC'] font-semibold">
                    省 NT$ {(product.originalPrice - product.price).toLocaleString()}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-[#2C1810]/65 font-['Noto_Sans_TC'] font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Material */}
              <div className="flex items-center gap-3 mb-6 p-3 bg-white border border-[#C9A84C]/15">
                <div className="text-[#C9A84C] text-xs tracking-wider font-['Noto_Sans_TC'] font-medium">材質</div>
                <div className="text-xs text-[#2C1810]/70 font-['Noto_Sans_TC'] font-light">{product.material}</div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 border border-[#C9A84C]/30 text-[#C9A84C] text-xs font-['Noto_Sans_TC'] tracking-wide">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm text-[#2C1810]/70 font-['Noto_Sans_TC']">數量</span>
                <div className="flex items-center border border-[#C9A84C]/30">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
                  >
                    <Minus size={13} className="text-[#2C1810]" />
                  </button>
                  <span className="w-10 text-center text-sm font-['Noto_Sans_TC'] text-[#2C1810]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-9 h-9 flex items-center justify-center hover:bg-[#C9A84C]/10 transition-colors"
                  >
                    <Plus size={13} className="text-[#2C1810]" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="btn-gold flex-1 py-3.5 text-sm tracking-widest uppercase font-['Noto_Sans_TC'] flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={16} />
                  加入購物車
                </button>
                <button
                  onClick={() => {
                    navigator.share?.({ title: product.name, url: window.location.href });
                  }}
                  className="btn-outline-gold w-12 flex items-center justify-center"
                >
                  <Share2 size={15} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: <Shield size={14} />, label: '品質保證' },
                  { icon: <Truck size={14} />, label: '免費配送' },
                  { icon: <RefreshCw size={14} />, label: '7天退換' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 p-3 bg-white border border-[#C9A84C]/10 text-center">
                    <span className="text-[#C9A84C]">{item.icon}</span>
                    <span className="text-[10px] text-[#2C1810]/60 font-['Noto_Sans_TC'] font-light">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase font-['Noto_Sans_TC'] mb-3">You May Also Like</div>
              <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2C1810] font-light">相關商品</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
