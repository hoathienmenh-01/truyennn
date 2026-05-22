"use client";

import { formatPrice, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface OrderItem {
  id: string;
  productName: string;
  variantName?: string;
  price: number;
  quantity: number;
  total: number;
  image?: string;
}

interface ShippingAddress {
  name: string;
  phone: string;
  street: string;
  ward: string;
  district: string;
  province: string;
}

interface OrderDetailProps {
  orderNumber: string;
  status: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  shippingAddress: ShippingAddress;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  deliveredAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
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

const paymentStatusConfig: Record<string, { label: string; variant: "success" | "warning" | "info" | "danger" | "default" }> = {
  PENDING: { label: "Chờ thanh toán", variant: "warning" },
  PAID: { label: "Đã thanh toán", variant: "success" },
  FAILED: { label: "Thất bại", variant: "danger" },
  REFUNDED: { label: "Đã hoàn tiền", variant: "info" },
  PARTIALLY_REFUNDED: { label: "Hoàn tiền một phần", variant: "info" },
};

export function OrderDetail({
  orderNumber,
  status,
  items,
  subtotal,
  shippingFee,
  discount,
  total,
  paymentMethod,
  paymentStatus,
  shippingAddress,
  trackingNumber,
  notes,
  createdAt,
  deliveredAt,
  cancelledAt,
  cancelReason,
}: OrderDetailProps) {
  const statusCfg = statusConfig[status] || { label: status, variant: "default" as const };
  const paymentCfg = paymentStatusConfig[paymentStatus] || { label: paymentStatus, variant: "default" as const };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Đơn hàng {orderNumber}</h2>
            <p className="text-sm text-gray-500 mt-1">Đặt lúc {formatDate(createdAt)}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={statusCfg.variant}>{statusCfg.label}</Badge>
            <Badge variant={paymentCfg.variant}>{paymentCfg.label}</Badge>
          </div>
        </div>
      </Card>

      {/* Items */}
      <Card className="p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Sản phẩm</h3>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 py-3 border-b border-gray-100 last:border-0">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-16 h-16 rounded-md object-cover flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                {item.variantName && (
                  <p className="text-xs text-gray-500 mt-0.5">{item.variantName}</p>
                )}
                <p className="text-xs text-gray-500 mt-0.5">x{item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{formatPrice(item.total)}</p>
                <p className="text-xs text-gray-400">{formatPrice(item.price)} / sp</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Shipping Info */}
      <Card className="p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Thông tin giao hàng</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p><span className="font-medium text-gray-900">{shippingAddress.name}</span> - {shippingAddress.phone}</p>
          <p>{shippingAddress.street}, {shippingAddress.ward}, {shippingAddress.district}, {shippingAddress.province}</p>
          {trackingNumber && (
            <p className="mt-2">
              <span className="font-medium">Mã vận đơn:</span> {trackingNumber}
            </p>
          )}
        </div>
      </Card>

      {/* Payment Summary */}
      <Card className="p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Thanh toán</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Tạm tính</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Phí vận chuyển</span>
            <span>{formatPrice(shippingFee)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Giảm giá</span>
              <span>-{formatPrice(discount)}</span>
            </div>
          )}
          <div className="border-t border-gray-200 pt-2 flex justify-between text-base font-semibold text-gray-900">
            <span>Tổng cộng</span>
            <span className="text-primary">{formatPrice(total)}</span>
          </div>
          <div className="pt-2 text-gray-600">
            <span>Phương thức: </span>
            <span className="font-medium text-gray-900">{paymentMethod}</span>
          </div>
        </div>
      </Card>

      {/* Notes / Cancel Info */}
      {notes && (
        <Card className="p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-2">Ghi chú</h3>
          <p className="text-sm text-gray-600">{notes}</p>
        </Card>
      )}

      {cancelledAt && (
        <Card className="p-6 border-red-200 bg-red-50">
          <h3 className="text-base font-semibold text-red-800 mb-2">Đơn hàng đã hủy</h3>
          <p className="text-sm text-red-600">Hủy lúc: {formatDate(cancelledAt)}</p>
          {cancelReason && <p className="text-sm text-red-600 mt-1">Lý do: {cancelReason}</p>}
        </Card>
      )}
    </div>
  );
}