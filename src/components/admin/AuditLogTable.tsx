"use client";

import { DataTable } from "./DataTable";

interface AuditLog {
  id: string;
  userId: string | null;
  action: string;
  entity: string;
  entityId: string | null;
  ipAddress: string | null;
  createdAt: string;
}

interface AuditLogTableProps {
  logs: AuditLog[];
  isLoading?: boolean;
}

export function AuditLogTable({ logs, isLoading }: AuditLogTableProps) {
  const columns = [
    { key: "action", header: "Hành động" },
    {
      key: "entity",
      header: "Đối tượng",
      render: (log: AuditLog) => (
        <span>
          {log.entity}
          {log.entityId && <span className="text-gray-400 text-xs ml-1">#{log.entityId}</span>}
        </span>
      ),
    },
    { key: "userId", header: "Người dùng" },
    { key: "ipAddress", header: "IP" },
    {
      key: "createdAt",
      header: "Thời gian",
      render: (log: AuditLog) => (
        <span className="text-gray-500 text-xs">
          {new Date(log.createdAt).toLocaleString("vi-VN")}
        </span>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-10 bg-gray-100 animate-pulse rounded" />
        ))}
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={logs}
      keyField="id"
      emptyMessage="Không có nhật ký hoạt động nào"
    />
  );
}