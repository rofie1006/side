// ELARA 購物車側邊欄
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Link } from "wouter";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: "oklch(0.90 0.005 80)" }}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} style={{ color: "oklch(0.22 0.04 255)" }} />
            <h2
              className="font-semibold text-base"
              style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
            >
              購物車
            </h2>
            {totalItems > 0 && (
              <span
                className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{ background: "oklch(0.72 0.08 50)", color: "oklch(0.15 0.02 50)" }}
              >
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={48} style={{ color: "oklch(0.85 0.005 80)" }} />
              <p
                className="text-sm"
                style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Noto Sans TC', sans-serif" }}
              >
                您的購物車是空的
              </p>
              <button onClick={onClose} className="btn-primary text-xs py-2 px-6">
                繼續購物
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-3 pb-4 border-b"
                  style={{ borderColor: "oklch(0.95 0.003 80)" }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover bg-gray-50"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-medium truncate"
                      style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.18 0.01 60)" }}
                    >
                      {item.product.name}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "oklch(0.52 0.015 60)", fontFamily: "'Montserrat', sans-serif" }}
                    >
                      尺碼 {item.size} · {item.color}
                    </p>
                    <p
                      className="text-sm font-semibold mt-1"
                      style={{ color: "oklch(0.22 0.04 255)", fontFamily: "'Montserrat', sans-serif" }}
                    >
                      NT$ {item.product.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                        className="w-6 h-6 border flex items-center justify-center hover:border-navy transition-colors"
                        style={{ borderColor: "oklch(0.85 0.005 80)" }}
                      >
                        <Minus size={10} />
                      </button>
                      <span className="text-sm w-6 text-center" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                        className="w-6 h-6 border flex items-center justify-center hover:border-navy transition-colors"
                        style={{ borderColor: "oklch(0.85 0.005 80)" }}
                      >
                        <Plus size={10} />
                      </button>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="ml-auto p-1 hover:text-red-500 transition-colors"
                        style={{ color: "oklch(0.52 0.015 60)" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-5 border-t"
            style={{ borderColor: "oklch(0.90 0.005 80)" }}
          >
            <div className="flex justify-between items-center mb-4">
              <span
                className="text-sm"
                style={{ fontFamily: "'Noto Sans TC', sans-serif", color: "oklch(0.52 0.015 60)" }}
              >
                小計
              </span>
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.18 0.01 60)" }}
              >
                NT$ {totalPrice.toLocaleString()}
              </span>
            </div>
            <button
              className="w-full btn-primary py-3 text-sm"
              onClick={onClose}
            >
              前往結帳
            </button>
            <button
              className="w-full mt-2 py-3 text-xs font-semibold border transition-colors hover:bg-gray-50"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                borderColor: "oklch(0.85 0.005 80)",
                color: "oklch(0.18 0.01 60)",
              }}
              onClick={onClose}
            >
              繼續購物
            </button>
          </div>
        )}
      </div>
    </>
  );
}
