"use client";

import { Badge } from "@/components/ui/Badge";

interface OrderStatusBadgeProps {
  status: string;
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

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const cfg = statusConfig[status] || { label: status, variant: "default" as const };
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
}