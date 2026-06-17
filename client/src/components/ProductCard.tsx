// ELARA 產品卡片元件
import { useState } from "react";
import { Link } from "wouter";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [wishlist, setWishlist] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[Math.floor(product.sizes.length / 2)] ?? product.sizes[0];
    addItem(product, defaultSize, product.colors[0]);
    toast.success(`已加入購物車`, {
      description: `${product.name} — 尺碼 ${defaultSize}`,
      duration: 2000,
    });
  };

  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="product-card group cursor-pointer bg-white"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-50 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.isNew && (
              <span className="badge-new">New</span>
            )}
            {product.isSale && (
              <span className="badge-sale">Sale</span>
            )}
            {product.isBestseller && (
              <span className="badge-bestseller">Best</span>
            )}
          </div>

          {/* Wishlist */}
          <button
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center transition-all hover:scale-110"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setWishlist(!wishlist);
            }}
            aria-label="加入願望清單"
          >
            <Heart
              size={14}
              fill={wishlist ? "oklch(0.72 0.08 50)" : "none"}
              stroke={wishlist ? "oklch(0.72 0.08 50)" : "oklch(0.52 0.015 60)"}
            />
          </button>

          {/* Quick Add */}
          <div
            className={`absolute bottom-0 left-0 right-0 transition-all duration-200 ${
              hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            <button
              className="w-full py-2.5 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
              style={{
                background: "oklch(0.22 0.04 255)",
                color: "white",
                fontFamily: "'Montserrat', sans-serif",
              }}
              onClick={handleQuickAdd}
            >
              <ShoppingBag size={12} />
              快速加入購物車
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p
            className="text-xs mb-1 tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {product.nameEn}
          </p>
          <h3
            className="text-sm font-medium mb-2 line-clamp-1"
            style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={10}
                fill={star <= Math.floor(product.rating) ? "oklch(0.72 0.08 50)" : "none"}
                stroke={star <= Math.floor(product.rating) ? "oklch(0.72 0.08 50)" : "oklch(0.75 0.02 255)"}
              />
            ))}
            <span
              className="text-xs ml-1"
              style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Montserrat', sans-serif" }}
            >
              ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span
              className="text-base font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              NT$ {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span
                className="text-xs line-through"
                style={{ color: "oklch(0.65 0.01 60)", fontFamily: "'Montserrat', sans-serif" }}
              >
                NT$ {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
