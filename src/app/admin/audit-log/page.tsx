import { Card } from "@/components/ui/Card";

const logs = [
  { id: "1", user: "admin@bookverse.vn", action: "Cập nhật sản phẩm", entity: "Product", entityId: "prod_123", ip: "192.168.1.1", date: "20/05/2024 15:30" },
  { id: "2", user: "staff1@bookverse.vn", action: "Xem đơn hàng", entity: "Order", entityId: "ord_456", ip: "192.168.1.2", date: "20/05/2024 15:25" },
  { id: "3", user: "admin@bookverse.vn", action: "Tạo mã giảm giá", entity: "Coupon", entityId: "cpn_789", ip: "192.168.1.1", date: "20/05/2024 15:20" },
  { id: "4", user: "admin@bookverse.vn", action: "Xóa danh mục", entity: "Category", entityId: "cat_012", ip: "192.168.1.1", date: "20/05/2024 15:10" },
  { id: "5", user: "staff2@bookverse.vn", action: "Cập nhật trạng thái đơn", entity: "Order", entityId: "ord_345", ip: "192.168.1.3", date: "20/05/2024 15:05" },
  { id: "6", user: "admin@bookverse.vn", action: "Đăng nhập", entity: "Auth", entityId: null, ip: "192.168.1.1", date: "20/05/2024 14:55" },
  { id: "7", user: "superadmin@bookverse.vn", action: "Thay đổi role user", entity: "User", entityId: "usr_567", ip: "192.168.1.4", date: "20/05/2024 14:45" },
  { id: "8", user: "admin@bookverse.vn", action: "Xuất báo cáo", entity: "Report", entityId: null, ip: "192.168.1.1", date: "20/05/2024 14:30" },
];

export default function AdminAuditLogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Nhật ký hoạt động</h1>
        <p className="text-gray-600 mt-1">{logs.length} hoạt động gần đây</p>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Người dùng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Hành động</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Đối tượng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">IP</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{log.user}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{log.action}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">{log.entity}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500 font-mono">{log.entityId || "—"}</td>
                  <td className="py-3 px-4 text-sm text-gray-500 font-mono">{log.ip}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}