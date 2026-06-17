// ELARA 分類產品列表頁
import { useState, useMemo } from "react";
import { SlidersHorizontal, ChevronDown, Grid3X3, List } from "lucide-react";
import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

interface CategoryPageProps {
  category: "casual" | "running" | "heels" | "other" | "all";
  title: string;
  subtitle: string;
  description: string;
  bannerImage: string;
}

type SortOption = "default" | "price-asc" | "price-desc" | "rating" | "newest";

export default function CategoryPage({
  category,
  title,
  subtitle,
  description,
  bannerImage,
}: CategoryPageProps) {
  const [sort, setSort] = useState<SortOption>("default");
  const [filterSale, setFilterSale] = useState(false);
  const [filterNew, setFilterNew] = useState(false);
  const [priceMax, setPriceMax] = useState(10000);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list: Product[] =
      category === "all"
        ? products
        : products.filter((p) => p.category === category);

    if (filterSale) list = list.filter((p) => p.isSale);
    if (filterNew) list = list.filter((p) => p.isNew);
    list = list.filter((p) => p.price <= priceMax);

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      case "newest":
        return [...list].filter((p) => p.isNew).concat(list.filter((p) => !p.isNew));
      default:
        return list;
    }
  }, [category, sort, filterSale, filterNew, priceMax]);

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Banner */}
      <div
        className="relative h-56 md:h-72 flex items-end overflow-hidden"
        style={{ background: "oklch(0.22 0.04 255)" }}
      >
        <img
          src={bannerImage}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, oklch(0.22 0.04 255 / 0.9) 0%, transparent 60%)" }} />
        <div className="container relative z-10 pb-10">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-2"
            style={{ color: "oklch(0.72 0.08 50)", fontFamily: "'Montserrat', sans-serif" }}
          >
            {subtitle}
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h1>
          <p
            className="text-sm mt-2"
            style={{ color: "oklch(0.75 0.02 255)", fontFamily: "'Noto Sans TC', sans-serif" }}
          >
            {description}
          </p>
        </div>
      </div>

      <div className="container py-8">
        {/* Toolbar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b"
          style={{ borderColor: "oklch(0.90 0.005 80)" }}
        >
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 text-sm font-medium px-4 py-2 border transition-colors hover:border-navy"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                borderColor: "oklch(0.85 0.005 80)",
                color: "oklch(0.18 0.01 60)",
              }}
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={14} />
              篩選
            </button>
            <span
              className="text-sm"
              style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Noto Sans TC', sans-serif" }}
            >
              共 {filtered.length} 件商品
            </span>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="text-sm px-3 py-2 border bg-white"
              style={{
                fontFamily: "'Noto Sans TC', sans-serif",
                borderColor: "oklch(0.85 0.005 80)",
                color: "oklch(0.18 0.01 60)",
              }}
            >
              <option value="default">預設排序</option>
              <option value="price-asc">價格：低到高</option>
              <option value="price-desc">價格：高到低</option>
              <option value="rating">評分最高</option>
              <option value="newest">最新上架</option>
            </select>
          </div>
        </div>

        {/* Filter Bar */}
        {showFilters && (
          <div
            className="flex flex-wrap gap-6 mb-6 p-4 border"
            style={{ borderColor: "oklch(0.90 0.005 80)", background: "oklch(0.98 0.003 80)" }}
          >
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filterSale}
                onChange={(e) => setFilterSale(e.target.checked)}
                className="w-4 h-4 accent-[oklch(0.22_0.04_255)]"
              />
              <span className="text-sm" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                特價商品
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filterNew}
                onChange={(e) => setFilterNew(e.target.checked)}
                className="w-4 h-4 accent-[oklch(0.22_0.04_255)]"
              />
              <span className="text-sm" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                新品上市
              </span>
            </label>
            <div className="flex items-center gap-3">
              <span className="text-sm" style={{ fontFamily: "'Noto Sans TC', sans-serif" }}>
                最高價格：NT$ {priceMax.toLocaleString()}
              </span>
              <input
                type="range"
                min={1000}
                max={10000}
                step={500}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-32"
              />
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p
              className="text-lg"
              style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Noto Sans TC', sans-serif" }}
            >
              目前沒有符合條件的商品
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
