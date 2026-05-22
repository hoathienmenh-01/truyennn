import { formatPrice } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  compareAtPrice?: number | null;
  size?: "sm" | "md" | "lg";
}

export function ProductPrice({ price, compareAtPrice, size = "md" }: ProductPriceProps) {
  const discount = compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className="flex items-baseline gap-3">
      <span className={`${sizeClasses[size]} font-bold text-red-600`}>
        {formatPrice(price)}
      </span>
      {compareAtPrice && (
        <span className="text-sm text-gray-400 line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}
      {discount > 0 && (
        <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded">
          -{discount}%
        </span>
      )}
    </div>
  );
}