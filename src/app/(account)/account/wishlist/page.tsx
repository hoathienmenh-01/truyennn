import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const wishlistItems = [
  {
    id: "1",
    name: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    price: 120000,
    originalPrice: 150000,
    image: "https://placehold.co/200x260?text=Book+1",
    slug: "dac-nhan-tam",
    inStock: true,
  },
  {
    id: "2",
    name: "Nhà Giả Kim",
    author: "Paulo Coelho",
    price: 85000,
    originalPrice: 99000,
    image: "https://placehold.co/200x260?text=Book+2",
    slug: "nha-gia-kim",
    inStock: true,
  },
  {
    id: "3",
    name: "Tư Duy Nhanh Và Chậm",
    author: "Daniel Kahneman",
    price: 195000,
    originalPrice: 195000,
    image: "https://placehold.co/200x260?text=Book+3",
    slug: "tu-duy-nhanh-va-cham",
    inStock: false,
  },
];

export default function WishlistPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sản phẩm yêu thích</h1>
        <p className="text-gray-600 mt-1">
          {wishlistItems.length} sản phẩm đã được lưu
        </p>
      </div>

      {wishlistItems.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có sản phẩm yêu thích</h3>
          <p className="text-gray-500 mb-6">Khám phá các sản phẩm và thêm vào danh sách yêu thích của bạn.</p>
          <Link href="/products">
            <Button>Khám phá sản phẩm</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((item) => (
            <Card key={item.id} className="overflow-hidden group">
              <Link href={`/products/${item.slug}`} className="block relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {!item.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">Hết hàng</span>
                  </div>
                )}
                <button
                  className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors"
                  aria-label="Xóa khỏi yêu thích"
                >
                  <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </Link>
              <div className="p-4">
                <Link href={`/products/${item.slug}`}>
                  <h3 className="font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-sm text-gray-500 mt-1">{item.author}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="font-bold text-primary">
                    {item.price.toLocaleString("vi-VN")}₫
                  </span>
                  {item.originalPrice > item.price && (
                    <span className="text-sm text-gray-400 line-through">
                      {item.originalPrice.toLocaleString("vi-VN")}₫
                    </span>
                  )}
                </div>
                <Button className="w-full mt-3" disabled={!item.inStock}>
                  {item.inStock ? "Thêm vào giỏ hàng" : "Hết hàng"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}