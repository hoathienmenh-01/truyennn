import { Card } from "@/components/ui/Card";

const orders = [
  { id: "ORD-001", customer: "Nguyễn Văn A", total: "450.000₫", status: "Đang giao", payment: "COD", date: "21/05/2024" },
  { id: "ORD-002", customer: "Trần Thị B", total: "1.200.000₫", status: "Chờ xác nhận", payment: "VNPay", date: "21/05/2024" },
  { id: "ORD-003", customer: "Lê Văn C", total: "320.000₫", status: "Đã giao", payment: "COD", date: "20/05/2024" },
  { id: "ORD-004", customer: "Phạm Thị D", total: "890.000₫", status: "Đang xử lý", payment: "MoMo", date: "20/05/2024" },
  { id: "ORD-005", customer: "Hoàng Văn E", total: "2.100.000₫", status: "Đã hủy", payment: "COD", date: "19/05/2024" },
];

const statusColors: Record<string, string> = {
  "Chờ xác nhận": "bg-yellow-100 text-yellow-700",
  "Đang xử lý": "bg-blue-100 text-blue-700",
  "Đang giao": "bg-purple-100 text-purple-700",
  "Đã giao": "bg-green-100 text-green-700",
  "Đã hủy": "bg-red-100 text-red-700",
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Đơn hàng</h1>
        <p className="text-gray-600 mt-1">{orders.length} đơn hàng</p>
      </div>

      <Card className="p-5">
        <div className="flex gap-4 mb-4 flex-wrap">
          <input type="text" placeholder="Tìm kiếm mã đơn hoặc khách hàng..." className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>Tất cả trạng thái</option>
            <option>Chờ xác nhận</option>
            <option>Đang xử lý</option>
            <option>Đang giao</option>
            <option>Đã giao</option>
            <option>Đã hủy</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>Tất cả thanh toán</option>
            <option>COD</option>
            <option>VNPay</option>
            <option>MoMo</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Mã đơn</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tổng tiền</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thanh toán</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <a href={`/admin/orders/${o.id}`} className="text-sm font-medium text-primary hover:underline">{o.id}</a>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{o.customer}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{o.total}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[o.status] || "bg-gray-100 text-gray-700"}`}>{o.status}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{o.payment}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{o.date}</td>
                  <td className="py-3 px-4">
                    <a href={`/admin/orders/${o.id}`} className="text-sm text-primary hover:underline">Chi tiết</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}