"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface CouponInputProps {
  onApply: (code: string) => void;
  onRemove?: () => void;
  appliedCode?: string;
  discount?: number;
  isLoading?: boolean;
  error?: string;
}

export function CouponInput({ onApply, onRemove, appliedCode, discount, isLoading, error }: CouponInputProps) {
  const [code, setCode] = useState("");

  const handleApply = () => {
    if (code.trim()) {
      onApply(code.trim().toUpperCase());
    }
  };

  if (appliedCode && discount !== undefined) {
    return (
      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
        <div>
          <p className="text-sm font-medium text-green-800">
            Mã {appliedCode} đã áp dụng
          </p>
          <p className="text-xs text-green-600">
            Giảm {discount.toLocaleString("vi-VN")}₫
          </p>
        </div>
        <button
          onClick={() => {
            onRemove?.();
            setCode("");
          }}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Xóa
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Nhập mã giảm giá"
          className="flex-1"
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
        />
        <Button
          variant="outline"
          onClick={handleApply}
          disabled={!code.trim() || isLoading}
        >
          {isLoading ? "..." : "Áp dụng"}
        </Button>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}