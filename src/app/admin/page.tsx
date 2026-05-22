import { Card } from "@/components/ui/Card";

const stats = [
  {
    label: "Doanh thu hôm nay",
    value: "12.450.000₫",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: "💰",
  },
  {
    label: "Đơn hàng mới",
    value: "24",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: "📦",
  },
  {
    label: "Khách hàng mới",
    value: "18",
    change: "+3.1%",
    changeType: "positive" as const,
    icon: "👥",
  },
  {
    label: "Tỷ lệ chuyển đổi",
    value: "3.24%",
    change: "-0.4%",
    changeType: "negative" as const,
    icon: "📈",
  },
];

const recentOrders = [
  { id: "ORD-001", customer: "Nguyễn Văn A", total: "450.000₫", status: "Đang giao", date: "21/05/2024" },
  { id: "ORD-002", customer: "Trần Thị B", total: "1.200.000₫", status: "Chờ xác nhận", date: "21/05/2024" },
  { id: "ORD-003", customer: "Lê Văn C", total: "320.000₫", status: "Đã giao", date: "20/05/2024" },
  { id: "ORD-004", customer: "Phạm Thị D", total: "890.000₫", status: "Đang xử lý", date: "20/05/2024" },
  { id: "ORD-005", customer: "Hoàng Văn E", total: "2.100.000₫", status: "Đã hủy", date: "19/05/2024" },
];

const statusColors: Record<string, string> = {
  "Chờ xác nhận": "bg-yellow-100 text-yellow-700",
  "Đang xử lý": "bg-blue-100 text-blue-700",
  "Đang giao": "bg-purple-100 text-purple-700",
  "Đã giao": "bg-green-100 text-green-700",
  "Đã hủy": "bg-red-100 text-red-700",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Tổng quan hoạt động kinh doanh</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <span
                    className={`text-xs font-medium ${
                      stat.changeType === "positive" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-xs text-gray-400">vs hôm qua</span>
                </div>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Doanh thu 7 ngày qua</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs bg-primary text-white rounded-full">7 ngày</button>
              <button className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200">
                30 ngày
              </button>
              <button className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200">
                90 ngày
              </button>
            </div>
          </div>
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 80, 55, 70, 90].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-primary/20 hover:bg-primary/40 rounded-t transition-colors cursor-pointer relative group"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {(height * 50000).toLocaleString("vi-VN")}₫
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Products */}
        <Card className="p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Sản phẩm bán chạy</h3>
          <div className="space-y-3">
            {[
              { name: "Đắc Nhân Tâm", sold: 45, revenue: "5.400.000₫" },
              { name: "Nhà Giả Kim", sold: 38, revenue: "3.230.000₫" },
              { name: "Tư Duy Nhanh Và Chậm", sold: 32, revenue: "6.240.000₫" },
              { name: "Muôn Kiếp Nhân Sinh", sold: 28, revenue: "4.480.000₫" },
              { name: "Cây Cam Ngọt", sold: 25, revenue: "2.500.000₫" },
            ].map((product, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-400 w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sold} đã bán</p>
                </div>
                <span className="text-sm font-semibold text-gray-900">{product.revenue}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Đơn hàng gần đây</h3>
          <a href="/admin/orders" className="text-sm text-primary hover:underline">
            Xem tất cả →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Mã đơn</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tổng tiền</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <a href={`/admin/orders/${order.id}`} className="text-sm font-medium text-primary hover:underline">
                      {order.id}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{order.customer}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{order.total}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[order.status] || "bg-gray-100 text-gray-700"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}