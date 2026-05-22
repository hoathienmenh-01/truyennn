import Link from "next/link";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const products = Array.from({ length: 12 }, (_, i) => ({
  id: `${i + 1}`,
  name: [
    "Nhà Giả Kim",
    "Đắc Nhân Tâm",
    "Tư Duy Nhanh và Chậm",
    "Muôn Kiếp Nhân Sinh",
    "Cà Phê Cùng Tony",
    "Trên Đường Băng",
    "Tuổi Trẻ Đáng Giá Bao Nhiêu",
    "Không Gia Đình",
    "Số Đỏ",
    "Tắt Đèn",
    "Chí Phèo",
    "Lão Hạc",
  ][i],
  author: [
    "Paulo Coelho",
    "Dale Carnegie",
    "Daniel Kahneman",
    "Nguyên Phong",
    "Tony Buổi Sáng",
    "Tony Buổi Sáng",
    "Rosie Nguyễn",
    "Hector Malot",
    "Vũ Trọng Phụng",
    "Ngô Tất Tố",
    "Nam Cao",
    "Nam Cao",
  ][i],
  price: [79000, 86000, 159000, 128000, 65000, 72000, 58000, 95000, 45000, 52000, 38000, 42000][i],
  compareAtPrice: [99000, 108000, null, 160000, null, 90000, null, 120000, null, null, null, null][i],
  image: `https://placehold.co/400x500/${["1E40AF", "059669", "F59E0B", "DC2626", "7C3AED", "0891B2", "BE185D", "4F46E5", "EA580C", "65A30D", "CA8A04", "9333EA"][i]}/FFFFFF?text=${encodeURIComponent(["Nha+Gia+Kim", "Dac+Nhan+Tam", "Tu+Duy", "Muon+Kiep", "Ca+Phe", "Tren+Duong+Bang", "Tuoi+Tre", "Khong+Gia+Dinh", "So+Do", "Tat+Den", "Chi+Pheo", "Lao+Hac"][i])}`,
  rating: (4 + Math.random()).toFixed(1),
  reviewCount: Math.floor(Math.random() * 500) + 50,
  badge: i < 3 ? "Bán chạy" : i < 6 ? "Giảm giá" : null,
}));

export default function ProductsPage() {
  return (
    <StoreLayout>
      <div className="bg-bg-secondary py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-text-secondary">
            <Link href="/" className="hover:text-primary">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="text-text-primary">Sản phẩm</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold text-text-primary">
            Tất cả sản phẩm
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Filters Sidebar */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="sticky top-20 space-y-6">
              {/* Search */}
              <div>
                <h3 className="font-medium text-text-primary">Tìm kiếm</h3>
                <input
                  type="text"
                  placeholder="Tìm sản phẩm..."
                  className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-medium text-text-primary">Danh mục</h3>
                <div className="mt-2 space-y-1">
                  {["Văn học", "Kinh tế", "Kỹ năng sống", "Thiếu nhi", "Ngoại ngữ", "Công nghệ"].map((cat) => (
                    <label key={cat} className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer hover:text-text-primary">
                      <input type="checkbox" className="rounded border-border" />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-medium text-text-primary">Khoảng giá</h3>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Từ"
                    className="w-24 rounded-lg border border-border px-2 py-1.5 text-sm"
                  />
                  <span className="text-text-secondary">-</span>
                  <input
                    type="number"
                    placeholder="Đến"
                    className="w-24 rounded-lg border border-border px-2 py-1.5 text-sm"
                  />
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-medium text-text-primary">Đánh giá</h3>
                <div className="mt-2 space-y-1">
                  {[5, 4, 3].map((star) => (
                    <label key={star} className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer hover:text-text-primary">
                      <input type="radio" name="rating" className="border-border" />
                      {"★".repeat(star)}{"☆".repeat(5 - star)} trở lên
                    </label>
                  ))}
                </div>
              </div>

              <Button className="w-full">Áp dụng bộ lọc</Button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Hiển thị <span className="font-medium text-text-primary">12</span> trên{" "}
                <span className="font-medium text-text-primary">200</span> sản phẩm
              </p>
              <select className="rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none">
                <option>Mới nhất</option>
                <option>Bán chạy</option>
                <option>Giá thấp đến cao</option>
                <option>Giá cao đến thấp</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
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
                          variant={product.badge === "Bán chạy" ? "danger" : "success"}
                          className="absolute left-3 top-3"
                        >
                          {product.badge}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <p className="text-xs text-text-secondary">{product.author}</p>
                      <h3 className="mt-1 font-medium text-text-primary line-clamp-2 group-hover:text-primary">
                        {product.name}
                      </h3>
                      <div className="mt-2 flex items-center gap-1">
                        <span className="text-sm text-accent">★</span>
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-xs text-text-secondary">({product.reviewCount})</span>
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

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" disabled>
                ← Trước
              </Button>
              {[1, 2, 3, "...", 10].map((page, i) => (
                <Button
                  key={i}
                  variant={page === 1 ? "primary" : "outline"}
                  size="sm"
                  className="min-w-[40px]"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="sm">
                Sau →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}