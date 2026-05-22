import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Báo cáo</h1>
          <p className="text-gray-600 mt-1">Báo cáo doanh thu & tồn kho</p>
        </div>
        <Button>Xuất Excel</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-5">
          <h3 className="text-sm font-medium text-gray-500">Tổng doanh thu</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">1,234,567,890₫</p>
          <p className="text-xs text-green-600 mt-1">+12.5% so với tháng trước</p>
        </Card>
        <Card className="p-5">
          <h3 className="text-sm font-medium text-gray-500">Đơn hàng</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">1,234</p>
          <p className="text-xs text-green-600 mt-1">+8.2% so với tháng trước</p>
        </Card>
        <Card className="p-5">
          <h3 className="text-sm font-medium text-gray-500">Giá trị TB/đơn</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">1,000,000₫</p>
          <p className="text-xs text-green-600 mt-1">+3.1% so với tháng trước</p>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Doanh thu theo tháng</h3>
        <div className="h-64 bg-gray-100 rounded flex items-center justify-center text-gray-400">
          Biểu đồ doanh thu (Recharts)
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top sản phẩm bán chạy</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Đã bán</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Doanh thu</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tồn kho</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Nhà Giả Kim", sold: 234, revenue: "23,400,000₫", stock: 56 },
                { name: "Đắc Nhân Tâm", sold: 189, revenue: "18,900,000₫", stock: 32 },
                { name: "Tôi Tài Giỏi, Bạn Cũng Thế", sold: 156, revenue: "15,600,000₫", stock: 78 },
                { name: "Hành Trình Về Phương Đông", sold: 134, revenue: "13,400,000₫", stock: 12 },
                { name: "Muôn Kiếp Nhân Sinh", sold: 98, revenue: "9,800,000₫", stock: 45 },
              ].map((p, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{p.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.sold}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.revenue}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}