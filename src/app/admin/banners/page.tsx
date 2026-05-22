import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const banners = [
  { id: "1", title: "Khuyến mãi hè 2024", image: "/images/banner1.jpg", position: "home", status: "active", startDate: "01/06/2024", endDate: "30/06/2024" },
  { id: "2", title: "Sách mới tháng 5", image: "/images/banner2.jpg", position: "home", status: "active", startDate: "01/05/2024", endDate: "31/05/2024" },
  { id: "3", title: "Flash Sale cuối tuần", image: "/images/banner3.jpg", position: "sidebar", status: "active", startDate: "17/05/2024", endDate: "19/05/2024" },
  { id: "4", title: "Tết Nguyên Đán", image: "/images/banner4.jpg", position: "home", status: "inactive", startDate: "01/02/2024", endDate: "15/02/2024" },
];

export default function AdminBannersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Banner</h1>
          <p className="text-gray-600 mt-1">{banners.length} banner</p>
        </div>
        <Button>+ Thêm banner</Button>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Banner</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tiêu đề</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Vị trí</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày bắt đầu</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày kết thúc</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((b) => (
                <tr key={b.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="w-20 h-12 bg-gray-200 rounded overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">Ảnh</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{b.title}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 capitalize">{b.position}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{b.startDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{b.endDate}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${b.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {b.status === "active" ? "Đang hiển thị" : "Đã ẩn"}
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