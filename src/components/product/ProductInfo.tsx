import { ProductPrice } from "./ProductPrice";
import { ProductVariantSelector } from "./ProductVariantSelector";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface Variant {
  id: string;
  name: string;
  price: number;
  stock: number;
  attributes?: Record<string, string>;
}

interface ProductInfoProps {
  name: string;
  price: number;
  compareAtPrice?: number | null;
  description?: string | null;
  sku?: string | null;
  stock: number;
  avgRating?: number | null;
  reviewCount?: number;
  variants?: Variant[];
  category?: string;
  tags?: string[];
}

export function ProductInfo({
  name,
  price,
  compareAtPrice,
  description,
  sku,
  stock,
  avgRating,
  reviewCount,
  variants,
  category,
  tags,
}: ProductInfoProps) {
  return (
    <div className="space-y-4">
      {category && (
        <p className="text-sm text-primary font-medium">{category}</p>
      )}
      <h1 className="text-2xl font-bold text-gray-900">{name}</h1>

      {avgRating && (
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i}>{i < Math.round(avgRating) ? "★" : "☆"}</span>
            ))}
          </div>
          <span className="text-sm text-gray-600">{avgRating.toFixed(1)}</span>
          {reviewCount && <span className="text-sm text-gray-400">({reviewCount} đánh giá)</span>}
        </div>
      )}

      <ProductPrice price={price} compareAtPrice={compareAtPrice} />

      {sku && <p className="text-sm text-gray-500">SKU: {sku}</p>}

      <div className="flex items-center gap-2">
        {stock > 0 ? (
          <Badge variant="success">Còn hàng ({stock})</Badge>
        ) : (
          <Badge variant="danger">Hết hàng</Badge>
        )}
      </div>

      {variants && variants.length > 0 && (
        <ProductVariantSelector variants={variants} />
      )}

      <div className="flex gap-3 pt-2">
        <Button size="lg" className="flex-1" disabled={stock === 0}>
          Thêm vào giỏ hàng
        </Button>
        <Button variant="outline" size="lg">
          ♡
        </Button>
      </div>

      {description && (
        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Mô tả sản phẩm</h3>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
        </div>
      )}

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}