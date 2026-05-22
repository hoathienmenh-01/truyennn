import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  avgRating?: number | null;
  reviewCount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export function ProductCard({ slug, name, price, compareAtPrice, image, avgRating, reviewCount, isNew, isFeatured }: ProductCardProps) {
  const discount = compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0;

  return (
    <Link href={`/products/${slug}`} className="group block">
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{discount}%
            </span>
          )}
          {isNew && (
            <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
              Mới
            </span>
          )}
          {isFeatured && !isNew && (
            <span className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
              Nổi bật
            </span>
          )}
        </div>
        <div className="p-3">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          {avgRating && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-400 text-xs">★</span>
              <span className="text-xs text-gray-600">{avgRating.toFixed(1)}</span>
              {reviewCount && <span className="text-xs text-gray-400">({reviewCount})</span>}
            </div>
          )}
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-sm font-bold text-red-600">{formatPrice(price)}</span>
            {compareAtPrice && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(compareAtPrice)}</span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}