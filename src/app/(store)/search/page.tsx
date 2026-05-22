import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'
import { ProductCard } from '@/components/product/ProductCard'

export const metadata: Metadata = {
  title: 'Tìm kiếm | BookVerse',
  description: 'Tìm kiếm sách tại BookVerse',
}

const sampleProducts = [
  {
    id: '1',
    name: 'Nhà Giả Kim',
    slug: 'nha-gia-kim',
    price: 79000,
    compareAtPrice: 99000,
    images: [{ url: 'https://placehold.co/400x500/1E40AF/FFFFFF?text=Nha+Gia+Kim', alt: 'Nhà Giả Kim' }],
    avgRating: 4.8,
    reviewCount: 256,
    isActive: true,
    isFeatured: true,
    categoryId: '1',
    stock: 50,
    salesCount: 1200,
    viewCount: 5000,
    description: '',
    shortDescription: '',
    sku: '',
    barcode: null,
    weight: null,
    lowStockThreshold: 5,
    costPrice: null,
    variants: [],
    tags: [],
    reviews: [],
    orderItems: [],
    cartItems: [],
    wishlistItems: [],
    seoTitle: null,
    seoDescription: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Đắc Nhân Tâm',
    slug: 'dac-nhan-tam',
    price: 86000,
    compareAtPrice: 108000,
    images: [{ url: 'https://placehold.co/400x500/059669/FFFFFF?text=Dac+Nhan+Tam', alt: 'Đắc Nhân Tâm' }],
    avgRating: 4.7,
    reviewCount: 189,
    isActive: true,
    isFeatured: true,
    categoryId: '5',
    stock: 35,
    salesCount: 980,
    viewCount: 4200,
    description: '',
    shortDescription: '',
    sku: '',
    barcode: null,
    weight: null,
    lowStockThreshold: 5,
    costPrice: null,
    variants: [],
    tags: [],
    reviews: [],
    orderItems: [],
    cartItems: [],
    wishlistItems: [],
    seoTitle: null,
    seoDescription: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Tư Duy Nhanh và Chậm',
    slug: 'tu-duy-nhanh-va-cham',
    price: 159000,
    compareAtPrice: 199000,
    images: [{ url: 'https://placehold.co/400x500/F59E0B/FFFFFF?text=Tu+Duy+Nhanh+va+Cham', alt: 'Tư Duy Nhanh và Chậm' }],
    avgRating: 4.6,
    reviewCount: 142,
    isActive: true,
    isFeatured: false,
    categoryId: '5',
    stock: 20,
    salesCount: 650,
    viewCount: 3100,
    description: '',
    shortDescription: '',
    sku: '',
    barcode: null,
    weight: null,
    lowStockThreshold: 5,
    costPrice: null,
    variants: [],
    tags: [],
    reviews: [],
    orderItems: [],
    cartItems: [],
    wishlistItems: [],
    seoTitle: null,
    seoDescription: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Clean Code',
    slug: 'clean-code',
    price: 250000,
    compareAtPrice: 320000,
    images: [{ url: 'https://placehold.co/400x500/DC2626/FFFFFF?text=Clean+Code', alt: 'Clean Code' }],
    avgRating: 4.9,
    reviewCount: 98,
    isActive: true,
    isFeatured: false,
    categoryId: '4',
    stock: 15,
    salesCount: 420,
    viewCount: 2800,
    description: '',
    shortDescription: '',
    sku: '',
    barcode: null,
    weight: null,
    lowStockThreshold: 5,
    costPrice: null,
    variants: [],
    tags: [],
    reviews: [],
    orderItems: [],
    cartItems: [],
    wishlistItems: [],
    seoTitle: null,
    seoDescription: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string }
}) {
  const query = searchParams.q || ''

  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Tìm kiếm</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Kết quả tìm kiếm
          </h1>
          {query && (
            <p className="text-muted-foreground">
              Kết quả cho: <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>
              {' '}({sampleProducts.length} sản phẩm)
            </p>
          )}
        </div>

        {/* Search Bar */}
        <form action="/search" method="GET" className="mb-8 max-w-2xl">
          <div className="flex gap-3">
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Nhập tên sách, tác giả hoặc từ khóa..."
              className="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Tìm kiếm
            </button>
          </div>
        </form>

        {/* Results */}
        {sampleProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sampleProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                image={product.images[0]?.url || ''}
                avgRating={product.avgRating}
                reviewCount={product.reviewCount}
                isFeatured={product.isFeatured}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
              Không tìm thấy kết quả
            </h2>
            <p className="text-muted-foreground">
              Thử tìm kiếm với từ khóa khác hoặc khám phá danh mục sản phẩm
            </p>
          </div>
        )}
      </div>
    </StoreLayout>
  )
}