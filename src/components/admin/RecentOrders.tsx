"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, formatDate } from "@/lib/utils";

interface RecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  status: string;
  createdAt: string;
}

interface RecentOrdersProps {
  orders: RecentOrder[];
}

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "info" | "danger" | "default" }> = {
  PENDING: { label: "Chờ xác nhận", variant: "warning" },
  CONFIRMED: { label: "Đã xác nhận", variant: "info" },
  PROCESSING: { label: "Đang xử lý", variant: "info" },
  SHIPPING: { label: "Đang giao", variant: "info" },
  DELIVERED: { label: "Đã giao", variant: "success" },
  COMPLETED: { label: "Hoàn thành", variant: "success" },
  CANCELLED: { label: "Đã hủy", variant: "danger" },
  RETURNED: { label: "Đã trả hàng", variant: "danger" },
};

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Đơn hàng gần đây</h3>
        <a href="/admin/orders" className="text-sm text-primary hover:underline">
          Xem tất cả
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-gray-500 font-medium">Mã đơn</th>
              <th className="text-left py-3 px-2 text-gray-500 font-medium">Khách hàng</th>
              <th className="text-right py-3 px-2 text-gray-500 font-medium">Tổng tiền</th>
              <th className="text-center py-3 px-2 text-gray-500 font-medium">Trạng thái</th>
              <th className="text-right py-3 px-2 text-gray-500 font-medium">Ngày đặt</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const cfg = statusConfig[order.status] || { label: order.status, variant: "default" as const };
              return (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2">
                    <a href={`/admin/orders/${order.id}`} className="text-primary hover:underline font-medium">
                      {order.orderNumber}
                    </a>
                  </td>
                  <td className="py-3 px-2 text-gray-700">{order.customerName}</td>
                  <td className="py-3 px-2 text-right font-medium">{formatPrice(order.total)}</td>
                  <td className="py-3 px-2 text-center">
                    <Badge variant={cfg.variant}>{cfg.label}</Badge>
                  </td>
                  <td className="py-3 px-2 text-right text-gray-500">{formatDate(order.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}