import { ProductCard } from "./ProductCard";

interface RelatedProduct {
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

interface RelatedProductsProps {
  products: RelatedProduct[];
  title?: string;
}

export function RelatedProducts({ products, title = "Sản phẩm liên quan" }: RelatedProductsProps) {
  if (!products.length) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
