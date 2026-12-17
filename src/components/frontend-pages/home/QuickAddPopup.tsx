"use client";

import { useState, useEffect, RefObject } from "react";
import { X, ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/hooks/useCart";

type VariantSize = {
  _id: string;
  name: string;
  sortOrder: number;
  sku_id: string;
  price: {
    $numberDecimal: string;
  };
  quantity: number;
};

type Variant = {
  _id: string;
  name: string;
  hexCode: string;
  sizes: VariantSize[];
};

type Props = {
  product: {
    _id: string;
    name: string;
    image: string;
    price: number;
    originalPrice: number;
    skus: any[];
    variants: Variant[];
    totalQuantity: number;
  };

  onClose: () => void;

  position: {
    top: number;
    left: number;
  };

  popupRef: RefObject<HTMLDivElement | null>;
};

export default function QuickAddPopup({
  product,
  onClose,
  position,
  popupRef,
}: Props) {
  const { addItem, loading } = useCart();

  const [selectedColor, setSelectedColor] = useState<Variant | null>(null);
  const [selectedSkuId, setSelectedSkuId] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const colors: Variant[] = product?.variants || [];
  const hasColors = colors.length > 0;

  const availableSizes = selectedColor?.sizes || [];

  // Auto select first color and first available size on mount
  useEffect(() => {
    if (hasColors && colors.length > 0) {
      // Select first color
      const firstColor = colors[0];
      setSelectedColor(firstColor);

      // Select first available size (in stock) for the first color
      if (firstColor.sizes && firstColor.sizes.length > 0) {
        const firstAvailableSize = firstColor.sizes.find(
          (size) => size.quantity > 0,
        );
        if (firstAvailableSize) {
          setSelectedSkuId(firstAvailableSize.sku_id);
        } else if (firstColor.sizes.length > 0) {
          // If no available sizes, select first size anyway (will be disabled)
          setSelectedSkuId(firstColor.sizes[0].sku_id);
        }
      }
    }
  }, [colors, hasColors]);

  // Update selected SKU when color changes - select first available size of new color
  useEffect(() => {
    if (
      selectedColor &&
      selectedColor.sizes &&
      selectedColor.sizes.length > 0
    ) {
      const firstAvailableSize = selectedColor.sizes.find(
        (size) => size.quantity > 0,
      );
      if (firstAvailableSize) {
        setSelectedSkuId(firstAvailableSize.sku_id);
      } else if (selectedColor.sizes.length > 0) {
        // If no available sizes, select first size anyway
        setSelectedSkuId(selectedColor.sizes[0].sku_id);
      }
    } else {
      setSelectedSkuId(null);
    }
  }, [selectedColor]);

  const handleColorSelect = (color: Variant) => {
    setSelectedColor(color);
  };

  const handleSizeSelect = (skuId: string) => {
    setSelectedSkuId(skuId);
  };

  const handleAddToCart = async () => {
    if (!selectedSkuId) return;

    try {
      await addItem(product._id, selectedSkuId, 1);
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        onClose();
      }, 700);
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  // Check if selected size is out of stock
  const isSelectedSizeOutOfStock = () => {
    if (!selectedColor || !selectedSkuId) return false;
    const selectedSize = selectedColor.sizes.find(
      (size) => size.sku_id === selectedSkuId,
    );
    return selectedSize ? selectedSize.quantity <= 0 : false;
  };

  const canAdd =
    selectedSkuId !== null &&
    !isSelectedSizeOutOfStock() &&
    (!hasColors || selectedColor !== null);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          display: "none",
          position: "fixed",
          inset: 0,
          zIndex: 8,
          backgroundColor: "rgba(0, 0, 0, 0.50)",
        }}
      />

      {/* Popup */}
      <div
        ref={popupRef}
        className="absolute -right-1 bottom-full z-[9] w-[160px] animate-[quickPopupFade_0.2s_ease] rounded-[14px] border border-[#ececec] bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,0.15)] sm:right-0 sm:w-[270px] sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Arrow */}
        <div className="absolute -bottom-[7px] right-[18px] h-3 w-3 rotate-45 border-b border-r border-[#ececec] bg-white sm:-bottom-2 sm:h-4 sm:w-4" />

        {/* Header */}
        <div className="mb-2 flex items-start justify-between sm:mb-4">
          <div className="flex items-center gap-[5px] sm:gap-[10px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-[40px] min-w-[40px] max-w-[40px] rounded-lg border border-[#eee] object-cover sm:h-[50px] sm:min-w-[50px] sm:max-w-[50px]"
            />

            <div className="text-left">
              <p className="m-0 text-[11px] font-semibold text-[#222] sm:text-[13px]">
                {product.name.length > 24
                  ? product.name.substring(0, 24) + "..."
                  : product.name}
              </p>

              <div className="mt-1 flex items-center gap-1 sm:gap-1.5">
                <span className="text-[11px] text-[#dda16b] sm:text-[13px]">
                  ₹{product.price?.toLocaleString("en-IN")}
                </span>

                {product.price < product.originalPrice && (
                  <span className="text-[10px] text-[#999] line-through sm:text-[11px]">
                    ₹{product.originalPrice?.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
            }}
          >
            <X size={18} color="#999" />
          </button>
        </div>

        {/* Color */}
        {hasColors && (
          <div className="mb-1 sm:mb-2">
            <p className="mb-1 text-left text-[10px] font-semibold text-[#666] sm:mb-2 sm:text-xs">
              Select Color
            </p>

            <div className="flex flex-wrap gap-1 sm:gap-2">
              {colors.map((color) => {
                const isSelected = selectedColor?._id === color._id;

                return (
                  <button
                    key={color._id}
                    onClick={() => handleColorSelect(color)}
                    className="rounded-full px-2 py-0.5 text-[11px] sm:px-3 sm:py-1.5 sm:text-xs"
                    style={{
                      border: isSelected
                        ? "1.5px solid #dda16b"
                        : "1px solid #ddd",
                      background: isSelected
                        ? "rgba(221,161,107,0.12)"
                        : "#fff",
                      color: isSelected ? "#8a5e2a" : "#333",
                      fontWeight: isSelected ? 600 : 500,
                      cursor: "pointer",
                    }}
                  >
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sizes */}
        <div className="mb-[10px] sm:mb-[18px]">
          <p className="mb-1 mt-0 text-left text-[10px] font-semibold text-[#666] sm:mb-2 sm:text-xs">
            Select Size
          </p>

          {hasColors && !selectedColor ? (
            <p className="text-[10px] text-[#999] sm:text-xs">
              Please select a color first
            </p>
          ) : (
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {availableSizes.map((size) => {
                const isSelected = selectedSkuId === size.sku_id;
                const outOfStock = size.quantity <= 0;

                return (
                  <button
                    key={size.sku_id}
                    disabled={outOfStock}
                    onClick={() => handleSizeSelect(size.sku_id)}
                    className="h-[24px] min-w-[30px] rounded-lg px-[5px] text-[10px] sm:h-[34px] sm:min-w-[42px] sm:px-[10px] sm:text-xs"
                    style={{
                      border: isSelected
                        ? "1.5px solid #dda16b"
                        : outOfStock
                          ? "1px solid #eee"
                          : "1px solid #ddd",
                      background: isSelected
                        ? "#dda16b"
                        : outOfStock
                          ? "#f5f5f5"
                          : "#fff",
                      color: isSelected ? "#fff" : outOfStock ? "#ccc" : "#333",
                      opacity: outOfStock ? 0.5 : 1,
                      cursor: outOfStock ? "not-allowed" : "pointer",
                      fontWeight: isSelected ? 600 : 500,
                    }}
                  >
                    {size.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddToCart}
          disabled={!canAdd || loading}
          className={`flex h-[33px] w-full items-center justify-center gap-2 rounded-[10px] border-0 text-[10px] font-bold transition-all duration-200 sm:h-[42px] sm:text-[13px] ${
            canAdd ? "bg-[#dda16b] text-white" : "bg-[#ddd] text-[#888]"
          } ${canAdd && !loading ? "cursor-pointer" : "cursor-not-allowed"} `}
        >
          {added ? (
            <>
              <Check size={16} />
              Added to Cart
            </>
          ) : loading ? (
            "Adding..."
          ) : isSelectedSizeOutOfStock() ? (
            "Out of Stock"
          ) : (
            <>
              <ShoppingBag size={16} />
              Add to Cart
            </>
          )}
        </button>

        <style jsx>{`
          @keyframes quickPopupFade {
            from {
              opacity: 0;
              transform: translateY(-100px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </>
  );
}
