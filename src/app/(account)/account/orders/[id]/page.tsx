import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const order = {
  id: "ORD-20240520-0001",
  date: "20/05/2024 14:30",
  status: "DELIVERED" as const,
  paymentMethod: "COD",
  paymentStatus: "PAID" as const,
  subtotal: 420000,
  shippingFee: 30000,
  discount: 0,
  total: 450000,
  shippingAddress: {
    name: "Nguyễn Văn A",
    phone: "0912345678",
    address: "123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
  },
  items: [
    {
      id: "1",
      name: "Đắc Nhân Tâm",
      variant: "Bìa mềm",
      price: 120000,
      quantity: 2,
      image: "https://placehold.co/80x80?text=Book",
    },
    {
      id: "2",
      name: "Nhà Giả Kim",
      variant: "Bìa cứng",
      price: 180000,
      quantity: 1,
      image: "https://placehold.co/80x80?text=Book",
    },
  ],
  timeline: [
    { status: "Đặt hàng thành công", date: "20/05/2024 14:30", done: true },
    { status: "Xác nhận đơn hàng", date: "20/05/2024 14:35", done: true },
    { status: "Đang giao hàng", date: "20/05/2024 16:00", done: true },
    { status: "Giao hàng thành công", date: "21/05/2024 09:15", done: true },
  ],
};

const statusMap: Record<string, { label: string; color: "green" | "blue" | "purple" | "red" | "yellow" }> = {
  PENDING: { label: "Chờ xác nhận", color: "yellow" },
  CONFIRMED: { label: "Đã xác nhận", color: "blue" },
  PROCESSING: { label: "Đang xử lý", color: "blue" },
  SHIPPING: { label: "Đang giao", color: "purple" },
  DELIVERED: { label: "Đã giao", color: "green" },
  COMPLETED: { label: "Hoàn thành", color: "green" },
  CANCELLED: { label: "Đã hủy", color: "red" },
  RETURNED: { label: "Trả hàng", color: "red" },
};

export default function OrderDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/account/orders"
            className="text-sm text-gray-500 hover:text-primary mb-2 inline-block"
          >
            ← Quay lại danh sách đơn hàng
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            Chi tiết đơn hàng #{order.id}
          </h1>
          <p className="text-gray-600 mt-1">Đặt ngày {order.date}</p>
        </div>
        <Badge variant={statusMap[order.status].color} size="md">
          {statusMap[order.status].label}
        </Badge>
      </div>

      {/* Timeline */}
      <Card className="p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Trạng thái đơn hàng</h2>
        <div className="relative">
          {order.timeline.map((step, index) => (
            <div key={index} className="flex gap-4 pb-6 last:pb-0">
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full ${
                    step.done ? "bg-green-500" : "bg-gray-300"
                  }`}
                />
                {index < order.timeline.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 ${
                      step.done ? "bg-green-500" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
              <div className="-mt-1">
                <p
                  className={`font-medium ${
                    step.done ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {step.status}
                </p>
                <p className="text-sm text-gray-500">{step.date}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Sản phẩm</h2>
            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-gray-100"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.variant}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-gray-600">
                        x{item.quantity}
                      </span>
                      <span className="font-medium text-gray-900">
                        {item.price.toLocaleString("vi-VN")}₫
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Shipping Address */}
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-3">
              Địa chỉ giao hàng
            </h2>
            <div className="text-gray-600">
              <p className="font-medium text-gray-900">
                {order.shippingAddress.name}
              </p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.address}</p>
            </div>
          </Card>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Thanh toán</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Phương thức</span>
                <span className="font-medium text-gray-900">
                  {order.paymentMethod === "COD" ? "Thanh toán khi nhận hàng (COD)" : order.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Trạng thái</span>
                <Badge variant="green" size="sm">Đã thanh toán</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Tổng đơn hàng</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Tạm tính</span>
                <span className="text-gray-900">
                  {order.subtotal.toLocaleString("vi-VN")}₫
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phí vận chuyển</span>
                <span className="text-gray-900">
                  {order.shippingFee.toLocaleString("vi-VN")}₫
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Giảm giá</span>
                <span className="text-gray-900">
                  -{order.discount.toLocaleString("vi-VN")}₫
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-100 font-semibold text-base">
                <span className="text-gray-900">Tổng cộng</span>
                <span className="text-primary">
                  {order.total.toLocaleString("vi-VN")}₫
                </span>
              </div>
            </div>
          </Card>

          <Button variant="outline" className="w-full">
            Hủy đơn hàng
          </Button>
        </div>
      </div>
    </div>
  );
}