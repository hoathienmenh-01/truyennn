import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const coupons = [
  { id: "1", code: "WELCOME10", discount: "10%", type: "percentage", usage: "45/100", startDate: "01/05/2024", endDate: "31/12/2024", status: "active" },
  { id: "2", code: "SUMMER50K", discount: "50.000₫", type: "fixed", usage: "23/50", startDate: "01/06/2024", endDate: "30/06/2024", status: "active" },
  { id: "3", code: "FREESHIP", discount: "Miễn phí ship", type: "freeship", usage: "120/200", startDate: "01/01/2024", endDate: "31/12/2024", status: "active" },
  { id: "4", code: "TET2024", discount: "20%", type: "percentage", usage: "0/100", startDate: "01/02/2024", endDate: "15/02/2024", status: "expired" },
];

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mã giảm giá</h1>
          <p className="text-gray-600 mt-1">{coupons.length} mã giảm giá</p>
        </div>
        <Button>+ Tạo mã giảm giá</Button>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Mã</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Giảm giá</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Loại</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Đã dùng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày bắt đầu</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày kết thúc</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className="text-sm font-mono font-medium text-primary bg-primary/5 px-2 py-1 rounded">{c.code}</span>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{c.discount}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 capitalize">{c.type}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.usage}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.startDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.endDate}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {c.status === "active" ? "Đang hoạt động" : "Hết hạn"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="text-sm text-primary hover:underline">Sửa</button>
                      <button className="text-sm text-red-600 hover:underline">Xóa</button>
                    </div>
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