import { Card } from "@/components/ui/Card";

const customers = [
  { id: "1", name: "Nguyễn Văn A", email: "nguyenvana@email.com", phone: "0901234567", orders: 12, totalSpent: "5.400.000₫", status: "active" },
  { id: "2", name: "Trần Thị B", email: "tranthib@email.com", phone: "0902345678", orders: 8, totalSpent: "3.200.000₫", status: "active" },
  { id: "3", name: "Lê Văn C", email: "levanc@email.com", phone: "0903456789", orders: 3, totalSpent: "960.000₫", status: "active" },
  { id: "4", name: "Phạm Thị D", email: "phamthid@email.com", phone: "0904567890", orders: 0, totalSpent: "0₫", status: "inactive" },
  { id: "5", name: "Hoàng Văn E", email: "hoangvane@email.com", phone: "0905678901", orders: 5, totalSpent: "4.200.000₫", status: "active" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Khách hàng</h1>
        <p className="text-gray-600 mt-1">{customers.length} khách hàng</p>
      </div>

      <Card className="p-5">
        <div className="flex gap-4 mb-4">
          <input type="text" placeholder="Tìm kiếm khách hàng..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>Tất cả trạng thái</option>
            <option>Đang hoạt động</option>
            <option>Đã khóa</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">SĐT</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Đơn hàng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tổng chi</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{c.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.email}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.phone}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{c.orders}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{c.totalSpent}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {c.status === "active" ? "Hoạt động" : "Đã khóa"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <a href={`/admin/customers/${c.id}`} className="text-sm text-primary hover:underline">Chi tiết</a>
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