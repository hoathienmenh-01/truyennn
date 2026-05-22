import Link from "next/link";
import { StoreLayout } from "@/components/layout/StoreLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default function CheckoutPage() {
  return (
    <StoreLayout>
      <div className="bg-bg-secondary py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-text-secondary">
            <Link href="/" className="hover:text-primary">Trang chủ</Link>
            <span>/</span>
            <Link href="/cart" className="hover:text-primary">Giỏ hàng</Link>
            <span>/</span>
            <span className="text-text-primary">Thanh toán</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold text-text-primary">Thanh toán</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stepper */}
        <div className="mb-8 flex items-center justify-center gap-4">
          {["Địa chỉ", "Thanh toán", "Xác nhận"].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                i === 0 ? "bg-primary text-white" : "bg-bg-secondary text-text-secondary"
              }`}>
                {i + 1}
              </div>
              <span className={`text-sm font-medium ${i === 0 ? "text-primary" : "text-text-secondary"}`}>
                {step}
              </span>
              {i < 2 && <div className="mx-2 h-px w-12 bg-border" />}
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-text-primary">Địa chỉ giao hàng</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-text-primary">Họ và tên</label>
                    <input type="text" className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Nguyễn Văn A" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">Số điện thoại</label>
                    <input type="tel" className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="0912345678" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-text-primary">Địa chỉ</label>
                    <input type="text" className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Số nhà, tên đường" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">Tỉnh/Thành phố</label>
                    <select className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none">
                      <option>Chọn tỉnh/thành phố</option>
                      <option>Hà Nội</option>
                      <option>TP. Hồ Chí Minh</option>
                      <option>Đà Nẵng</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary">Quận/Huyện</label>
                    <select className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm focus:border-primary focus:outline-none">
                      <option>Chọn quận/huyện</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-text-primary">Phương thức thanh toán</h2>
                <div className="mt-4 space-y-3">
                  {[
                    { id: "cod", name: "Thanh toán khi nhận hàng (COD)", desc: "Trả tiền mặt khi nhận hàng" },
                    { id: "vnpay", name: "VNPay", desc: "Thanh toán qua VNPay QR / Internet Banking" },
                    { id: "momo", name: "Ví MoMo", desc: "Thanh toán qua ví điện tử MoMo" },
                    { id: "transfer", name: "Chuyển khoản ngân hàng", desc: "Chuyển khoản qua tài khoản ngân hàng" },
                  ].map((method) => (
                    <label key={method.id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 hover:border-primary">
                      <input type="radio" name="payment" defaultChecked={method.id === "cod"} className="mt-0.5" />
                      <div>
                        <p className="font-medium text-text-primary">{method.name}</p>
                        <p className="text-sm text-text-secondary">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-text-primary">Đơn hàng</h3>
                <div className="mt-4 space-y-3">
                  {[
                    { name: "Nhà Giả Kim", qty: 2, price: 79000 },
                    { name: "Đắc Nhân Tâm", qty: 1, price: 86000 },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-text-primary">{item.name} x{item.qty}</span>
                      <span className="text-text-primary">{(item.price * item.qty).toLocaleString("vi-VN")}đ</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Tạm tính</span>
                    <span className="text-text-primary">244.000đ</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Phí vận chuyển</span>
                    <span className="text-text-primary">30.000đ</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Giảm giá</span>
                    <span className="text-danger">-0đ</span>
                  </div>
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="font-semibold text-text-primary">Tổng cộng</span>
                    <span className="text-xl font-bold text-primary">274.000đ</span>
                  </div>
                </div>
                <Button className="mt-6 w-full" size="lg">
                  Đặt hàng
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}