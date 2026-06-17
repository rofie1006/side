// ELARA 產品詳情頁
import { useState } from "react";
import { useParams, Link } from "wouter";
import { Star, ShoppingBag, Heart, ArrowLeft, Shield, Truck, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import { getProductById, products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [wishlist, setWishlist] = useState(false);
  const [qty, setQty] = useState(1);
  const [expandDesc, setExpandDesc] = useState(true);
  const [expandShipping, setExpandShipping] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg mb-4" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
            找不到此商品
          </p>
          <Link href="/">
            <button className="btn-primary">返回首頁</button>
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("請選擇尺碼");
      return;
    }
    for (let i = 0; i < qty; i++) {
      addItem(product, selectedSize, product.colors[selectedColor]);
    }
    toast.success("已加入購物車！", {
      description: `${product.name} — 尺碼 ${selectedSize} × ${qty}`,
    });
  };

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Breadcrumb */}
      <div className="container py-4">
        <div className="flex items-center gap-2 text-xs" style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Montserrat', sans-serif" }}>
          <Link href="/"><span className="hover:text-navy transition-colors cursor-pointer">首頁</span></Link>
          <span>/</span>
          <Link href={`/${product.category}`}><span className="hover:text-navy transition-colors cursor-pointer capitalize">{product.category}</span></Link>
          <span>/</span>
          <span style={{ color: "oklch(0.18 0.01 60)" }}>{product.name}</span>
        </div>
      </div>

      <div className="container pb-16">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <div className="relative">
            <Link href={`/${product.category}`}>
              <button
                className="absolute top-4 left-4 z-10 flex items-center gap-1 text-xs font-medium px-3 py-2 bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.18 0.01 60)" }}
              >
                <ArrowLeft size={12} /> 返回
              </button>
            </Link>
            <div className="aspect-square bg-gray-50 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-1">
              {product.isNew && <span className="badge-new">New</span>}
              {product.isSale && <span className="badge-sale">Sale</span>}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <p
              className="text-xs tracking-[0.2em] uppercase mb-2"
              style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
            >
              {product.nameEn}
            </p>
            <h1
              className="text-3xl md:text-4xl font-bold mb-3"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    fill={star <= Math.floor(product.rating) ? "oklch(0.72 0.08 50)" : "none"}
                    stroke={star <= Math.floor(product.rating) ? "oklch(0.72 0.08 50)" : "oklch(0.75 0.02 255)"}
                  />
                ))}
              </div>
              <span className="text-sm" style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Montserrat', sans-serif" }}>
                {product.rating} ({product.reviewCount} 則評價)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6 pb-6 border-b" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
              <span
                className="text-3xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
              >
                NT$ {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span
                  className="text-base line-through"
                  style={{ color: "oklch(0.65 0.01 60)", fontFamily: "'Montserrat', sans-serif" }}
                >
                  NT$ {product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.originalPrice && (
                <span
                  className="text-sm font-bold px-2 py-0.5"
                  style={{ background: "oklch(0.72 0.08 50)", color: "oklch(0.15 0.02 50)", fontFamily: "'Montserrat', sans-serif" }}
                >
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Color */}
            <div className="mb-5">
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.18 0.01 60)" }}
              >
                顏色：<span style={{ color: "oklch(0.52 0.015 60)", fontWeight: 400 }}>{product.colors[selectedColor]}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((color, i) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(i)}
                    className="px-3 py-1.5 text-xs border transition-all"
                    style={{
                      fontFamily: "'Noto Sans TC', sans-serif",
                      borderColor: selectedColor === i ? "oklch(0.22 0.04 255)" : "oklch(0.85 0.005 80)",
                      color: selectedColor === i ? "oklch(0.22 0.04 255)" : "oklch(0.52 0.015 60)",
                      fontWeight: selectedColor === i ? 600 : 400,
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.18 0.01 60)" }}
              >
                尺碼：
                {selectedSize && (
                  <span style={{ color: "oklch(0.52 0.015 60)", fontWeight: 400 }}>{selectedSize}</span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "oklch(0.18 0.01 60)" }}
              >
                數量
              </p>
              <div className="flex items-center border" style={{ borderColor: "oklch(0.85 0.005 80)" }}>
                <button
                  className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  −
                </button>
                <span
                  className="w-10 text-center text-sm"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {qty}
                </span>
                <button
                  className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 transition-colors text-lg"
                  onClick={() => setQty(qty + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mb-6">
              <button
                className="flex-1 btn-primary py-4 flex items-center justify-center gap-2"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={16} />
                加入購物車
              </button>
              <button
                className="w-12 h-12 border flex items-center justify-center transition-all hover:border-rose-gold"
                style={{ borderColor: "oklch(0.85 0.005 80)" }}
                onClick={() => setWishlist(!wishlist)}
                aria-label="加入願望清單"
              >
                <Heart
                  size={16}
                  fill={wishlist ? "oklch(0.72 0.08 50)" : "none"}
                  stroke={wishlist ? "oklch(0.72 0.08 50)" : "oklch(0.52 0.015 60)"}
                />
              </button>
            </div>

            {/* Material & Heel */}
            <div
              className="flex gap-6 py-4 border-t border-b mb-4 text-xs"
              style={{ borderColor: "oklch(0.90 0.005 80)", fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
            >
              <span>材質：{product.material}</span>
              {product.heel && <span>跟型：{product.heel}</span>}
            </div>

            {/* Accordion: Description */}
            <div className="border-b" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
              <button
                className="w-full flex items-center justify-between py-4 text-sm font-semibold"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}
                onClick={() => setExpandDesc(!expandDesc)}
              >
                商品描述
                {expandDesc ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {expandDesc && (
                <p
                  className="pb-4 text-sm leading-relaxed"
                  style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
                >
                  {product.description}
                </p>
              )}
            </div>

            {/* Accordion: Shipping */}
            <div className="border-b" style={{ borderColor: "oklch(0.90 0.005 80)" }}>
              <button
                className="w-full flex items-center justify-between py-4 text-sm font-semibold"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}
                onClick={() => setExpandShipping(!expandShipping)}
              >
                配送與退換貨
                {expandShipping ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {expandShipping && (
                <div
                  className="pb-4 space-y-3"
                >
                  {[
                    { icon: Truck, text: "NT$3,000 以上訂單免運費，一般配送 2-3 個工作天" },
                    { icon: RefreshCw, text: "30 天無憂退換貨，商品須保持原始狀態" },
                    { icon: Shield, text: "100% 正品保證，每件商品均附原廠認證" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-start gap-3">
                      <Icon size={14} className="mt-0.5 shrink-0" style={{ color: "oklch(0.72 0.08 50)" }} />
                      <span
                        className="text-sm"
                        style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
                      >
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="mb-8">
              <p
                className="text-xs tracking-[0.25em] uppercase mb-2"
                style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
              >
                You May Also Like
              </p>
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
              >
                相關商品
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
