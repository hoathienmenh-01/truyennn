import Link from "next/link";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const cartItems = [
  {
    id: "1",
    name: "Nhà Giả Kim",
    author: "Paulo Coelho",
    price: 79000,
    quantity: 2,
    image: "https://placehold.co/100x130/1E40AF/FFFFFF?text=Nha+Gia+Kim",
  },
  {
    id: "2",
    name: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    price: 86000,
    quantity: 1,
    image: "https://placehold.co/100x130/059669/FFFFFF?text=Dac+Nhan+Tam",
  },
];

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 300000 ? 0 : 30000;
  const total = subtotal + shipping;

  return (
    <StoreLayout>
      <div className="bg-bg-secondary py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-text-secondary">
            <Link href="/" className="hover:text-primary">Trang chủ</Link>
            <span>/</span>
            <span className="text-text-primary">Giỏ hàng</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold text-text-primary">Giỏ hàng</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-6xl">🛒</div>
            <h2 className="mt-4 text-xl font-semibold text-text-primary">Giỏ hàng trống</h2>
            <p className="mt-2 text-text-secondary">Hãy thêm sản phẩm vào giỏ hàng của bạn</p>
            <Link href="/products" className="mt-6">
              <Button>Tiếp tục mua sắm</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="flex gap-4 p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <Link href={`/products/${item.id}`} className="font-medium text-text-primary hover:text-primary">
                        {item.name}
                      </Link>
                      <p className="text-sm text-text-secondary">{item.author}</p>
                      <p className="mt-1 font-semibold text-primary">
                        {item.price.toLocaleString("vi-VN")}đ
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex items-center rounded-lg border border-border">
                          <button className="px-3 py-1 text-text-secondary hover:text-text-primary">−</button>
                          <span className="px-3 py-1 font-medium">{item.quantity}</span>
                          <button className="px-3 py-1 text-text-secondary hover:text-text-primary">+</button>
                        </div>
                        <button className="text-sm text-danger hover:underline">Xóa</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-text-primary">
                        {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <Card className="sticky top-20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-text-primary">Tổng đơn hàng</h3>
                  <div className="mt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Tạm tính</span>
                      <span className="text-text-primary">{subtotal.toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Phí vận chuyển</span>
                      <span className="text-text-primary">
                        {shipping === 0 ? "Miễn phí" : `${shipping.toLocaleString("vi-VN")}đ`}
                      </span>
                    </div>
                    <div className="border-t border-border pt-3">
                      <div className="flex justify-between">
                        <span className="font-semibold text-text-primary">Tổng cộng</span>
                        <span className="text-xl font-bold text-primary">
                          {total.toLocaleString("vi-VN")}đ
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-text-secondary">Đã bao gồm VAT</p>
                    </div>
                  </div>
                  <Link href="/checkout" className="mt-6 block">
                    <Button className="w-full" size="lg">
                      Thanh toán
                    </Button>
                  </Link>
                  <Link href="/products" className="mt-3 block text-center text-sm text-primary hover:underline">
                    ← Tiếp tục mua sắm
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </StoreLayout>
  );
}