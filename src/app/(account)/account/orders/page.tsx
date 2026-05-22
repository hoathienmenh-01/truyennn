import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const orders = [
  {
    id: "ORD-20240520-0001",
    date: "20/05/2024",
    status: "DELIVERED" as const,
    total: 450000,
    items: 3,
  },
  {
    id: "ORD-20240518-0002",
    date: "18/05/2024",
    status: "SHIPPING" as const,
    total: 280000,
    items: 1,
  },
  {
    id: "ORD-20240515-0003",
    date: "15/05/2024",
    status: "PROCESSING" as const,
    total: 890000,
    items: 5,
  },
  {
    id: "ORD-20240510-0004",
    date: "10/05/2024",
    status: "CANCELLED" as const,
    total: 150000,
    items: 2,
  },
];

const statusMap = {
  PENDING: { label: "Chờ xác nhận", color: "yellow" as const },
  CONFIRMED: { label: "Đã xác nhận", color: "blue" as const },
  PROCESSING: { label: "Đang xử lý", color: "blue" as const },
  SHIPPING: { label: "Đang giao", color: "purple" as const },
  DELIVERED: { label: "Đã giao", color: "green" as const },
  COMPLETED: { label: "Hoàn thành", color: "green" as const },
  CANCELLED: { label: "Đã hủy", color: "red" as const },
  RETURNED: { label: "Trả hàng", color: "red" as const },
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng của tôi</h1>
          <p className="text-gray-600 mt-1">Lịch sử đơn hàng của bạn</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {["Tất cả", "Chờ xác nhận", "Đang xử lý", "Đang giao", "Đã giao", "Đã hủy"].map(
          (filter) => (
            <Button
              key={filter}
              variant={filter === "Tất cả" ? "primary" : "outline"}
              size="sm"
            >
              {filter}
            </Button>
          )
        )}
      </div>

      {orders.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có đơn hàng nào</h3>
          <p className="text-gray-500 mb-6">Bạn chưa có đơn hàng nào. Hãy mua sắm ngay!</p>
          <Link href="/products">
            <Button>Mua sắm ngay</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} href={`/account/orders/${order.id}`}>
              <Card className="p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gray-900">{order.id}</span>
                    <Badge variant={statusMap[order.status].color}>
                      {statusMap[order.status].label}
                    </Badge>
                  </div>
                  <span className="text-sm text-gray-500">{order.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    {order.items} sản phẩm
                  </span>
                  <span className="font-semibold text-gray-900">
                    {order.total.toLocaleString("vi-VN")}₫
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}