import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
  subtotal: number;
  shippingFee?: number;
  discount?: number;
  total: number;
  itemCount: number;
  onCheckout?: () => void;
  isLoading?: boolean;
}

export function CartSummary({
  subtotal,
  shippingFee = 0,
  discount = 0,
  total,
  itemCount,
  onCheckout,
  isLoading = false,
}: CartSummaryProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Tóm tắt đơn hàng</h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Tạm tính ({itemCount} sản phẩm)</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {shippingFee > 0 && (
          <div className="flex justify-between text-gray-600">
            <span>Phí vận chuyển</span>
            <span>{formatPrice(shippingFee)}</span>
          </div>
        )}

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
      </div>

      <Button
        className="w-full"
        size="lg"
        onClick={onCheckout}
        disabled={itemCount === 0 || isLoading}
      >
        {isLoading ? "Đang xử lý..." : "Tiến hành thanh toán"}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        Phí vận chuyển sẽ được tính chính xác tại bước thanh toán
      </p>
    </div>
  );
}