import Link from "next/link";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const categories = [
  { name: "Văn học", slug: "van-hoc", icon: "📚", count: 120 },
  { name: "Kinh tế", slug: "kinh-te", icon: "💼", count: 85 },
  { name: "Kỹ năng sống", slug: "ky-nang-song", icon: "🌟", count: 64 },
  { name: "Thiếu nhi", slug: "thieu-nhi", icon: "🧒", count: 93 },
  { name: "Ngoại ngữ", slug: "ngoai-ngu", icon: "🌍", count: 47 },
  { name: "Công nghệ", slug: "cong-nghe", icon: "💻", count: 56 },
];

const featuredProducts = [
  {
    id: "1",
    name: "Nhà Giả Kim",
    author: "Paulo Coelho",
    price: 79000,
    compareAtPrice: 99000,
    image: "https://placehold.co/400x500/1E40AF/FFFFFF?text=Nha+Gia+Kim",
    rating: 4.8,
    reviewCount: 234,
    badge: "Bán chạy",
  },
  {
    id: "2",
    name: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    price: 86000,
    compareAtPrice: 108000,
    image: "https://placehold.co/400x500/059669/FFFFFF?text=Dac+Nhan+Tam",
    rating: 4.7,
    reviewCount: 567,
    badge: "Giảm 20%",
  },
  {
    id: "3",
    name: "Tư Duy Nhanh và Chậm",
    author: "Daniel Kahneman",
    price: 159000,
    compareAtPrice: null,
    image: "https://placehold.co/400x500/F59E0B/FFFFFF?text=Tu+Duy",
    rating: 4.6,
    reviewCount: 189,
    badge: null,
  },
  {
    id: "4",
    name: "Muôn Kiếp Nhân Sinh",
    author: "Nguyên Phong",
    price: 128000,
    compareAtPrice: 160000,
    image: "https://placehold.co/400x500/DC2626/FFFFFF?text=Muon+Kiep",
    rating: 4.9,
    reviewCount: 892,
    badge: "Best Seller",
  },
];

export default function HomePage() {
  return (
    <StoreLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Khám phá thế giới
                <br />
                <span className="text-accent">tri thức</span> cùng chúng tôi
              </h1>
              <p className="mt-4 text-lg text-white/80">
                Hàng ngàn đầu sách chất lượng với giá tốt nhất. Giao hàng miễn
                phí cho đơn từ 300.000đ.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                    Mua sắm ngay
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    Xem danh mục
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-white/70">
                <div>
                  <span className="block text-2xl font-bold text-white">
                    10,000+
                  </span>
                  Sản phẩm
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div>
                  <span className="block text-2xl font-bold text-white">
                    50,000+
                  </span>
                  Khách hàng
                </div>
                <div className="h-8 w-px bg-white/20" />
                <div>
                  <span className="block text-2xl font-bold text-white">
                    4.8
                  </span>
                  Đánh giá
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 rounded-2xl bg-white/10 blur-xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  {featuredProducts.slice(0, 4).map((product) => (
                    <div
                      key={product.id}
                      className="overflow-hidden rounded-xl bg-white/10 backdrop-blur"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-bg to-transparent" />
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary">
                Danh mục nổi bật
              </h2>
              <p className="mt-1 text-text-secondary">
                Khám phá sách theo chủ đề bạn yêu thích
              </p>
            </div>
            <Link
              href="/categories"
              className="text-sm font-medium text-primary hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link key={category.slug} href={`/categories/${category.slug}`}>
                <Card className="group cursor-pointer transition-all hover:shadow-md hover:-translate-y-1">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <span className="text-4xl">{category.icon}</span>
                    <h3 className="mt-3 font-medium text-text-primary group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {category.count} sản phẩm
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text-primary">
                Sản phẩm nổi bật
              </h2>
              <p className="mt-1 text-text-secondary">
                Những cuốn sách được yêu thích nhất
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-primary hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="group h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                  <div className="relative aspect-[3/4] overflow-hidden bg-bg-secondary">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.badge && (
                      <Badge
                        variant={
                          product.badge === "Bán chạy" ? "danger" : "success"
                        }
                        className="absolute left-3 top-3"
                      >
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <p className="text-xs text-text-secondary">
                      {product.author}
                    </p>
                    <h3 className="mt-1 font-medium text-text-primary line-clamp-2 group-hover:text-primary">
                      {product.name}
                    </h3>
                    <div className="mt-2 flex items-center gap-1">
                      <span className="text-sm text-accent">★</span>
                      <span className="text-sm font-medium text-text-primary">
                        {product.rating}
                      </span>
                      <span className="text-xs text-text-secondary">
                        ({product.reviewCount})
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">
                        {product.price.toLocaleString("vi-VN")}đ
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-sm text-text-secondary line-through">
                          {product.compareAtPrice.toLocaleString("vi-VN")}đ
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-light p-12 text-center text-white">
            <h2 className="text-3xl font-bold">
              Đăng ký nhận tin để không bỏ lỡ ưu đãi
            </h2>
            <p className="mt-3 text-white/80">
              Nhận thông tin về sách mới, khuyến mãi và sự kiện đặc biệt
            </p>
            <form className="mx-auto mt-6 flex max-w-md gap-3">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 rounded-lg px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="bg-accent text-white hover:bg-accent/90">
                Đăng ký
              </Button>
            </form>
          </div>
        </div>
      </section>
    </StoreLayout>
  );
}