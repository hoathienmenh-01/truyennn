"use client";

import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

interface CartItemData {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  variantName?: string;
  price: number;
  quantity: number;
  maxStock: number;
}

interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 last:border-0">
      <div className="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
        <img
          src={item.productImage}
          alt={item.productName}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-gray-900 truncate">{item.productName}</h3>
        {item.variantName && (
          <p className="text-xs text-gray-500 mt-0.5">Phân loại: {item.variantName}</p>
        )}
        <p className="text-sm font-semibold text-primary mt-1">{formatPrice(item.price)}</p>

        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              onClick={() => onUpdateQuantity?.(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="px-2 py-1 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-30"
            >
              −
            </button>
            <span className="px-3 py-1 text-sm font-medium text-gray-900 min-w-[2rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity?.(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.maxStock}
              className="px-2 py-1 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-30"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onRemove?.(item.id)}
            className="text-xs text-danger hover:underline"
          >
            Xóa
          </button>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
      </div>
    </div>
  );
}