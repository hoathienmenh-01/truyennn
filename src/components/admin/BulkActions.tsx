"use client";

import { Button } from "@/components/ui/Button";

interface BulkActionsProps {
  selectedCount: number;
  onActivate: () => void;
  onDeactivate: () => void;
  onDelete: () => void;
  onExport?: () => void;
  isLoading?: boolean;
}

export function BulkActions({
  selectedCount,
  onActivate,
  onDeactivate,
  onDelete,
  onExport,
  isLoading,
}: BulkActionsProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-lg mb-4">
      <span className="text-sm font-medium text-primary">
        Đã chọn {selectedCount} mục
      </span>
      <div className="flex items-center gap-2 ml-auto">
        <Button size="sm" variant="outline" onClick={onActivate} disabled={isLoading}>
          Kích hoạt
        </Button>
        <Button size="sm" variant="outline" onClick={onDeactivate} disabled={isLoading}>
          Ẩn
        </Button>
        {onExport && (
          <Button size="sm" variant="outline" onClick={onExport} disabled={isLoading}>
            Xuất
          </Button>
        )}
        <Button size="sm" variant="danger" onClick={onDelete} disabled={isLoading}>
          Xóa
        </Button>
      </div>
    </div>
  );
}