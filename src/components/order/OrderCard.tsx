"use client";

import { formatPrice, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

interface OrderCardProps {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  itemCount: number;
  createdAt: string;
  href?: string;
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

export function OrderCard({ id, orderNumber, status, total, itemCount, createdAt, href }: OrderCardProps) {
  const config = statusConfig[status] || { label: status, variant: "default" as const };

  const content = (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-900">{orderNumber}</span>
        <Badge variant={config.variant}>{config.label}</Badge>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div>
          <p>{itemCount} sản phẩm</p>
          <p className="text-xs text-gray-400 mt-0.5">{formatDate(createdAt)}</p>
        </div>
        <p className="font-semibold text-gray-900">{formatPrice(total)}</p>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}