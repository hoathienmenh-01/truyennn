import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const posts = [
  { id: "1", title: "Top 10 cuốn sách hay nhất tháng 5", author: "Admin", status: "published", date: "15/05/2024", views: 1234 },
  { id: "2", title: "Cách đọc sách hiệu quả cho người bận rộn", author: "Admin", status: "published", date: "10/05/2024", views: 856 },
  { id: "3", title: "Review sách: Nhà Giả Kim", author: "Nguyễn Văn A", status: "draft", date: "08/05/2024", views: 0 },
  { id: "4", title: "Sách thiếu nhi: Top lựa chọn cho bé", author: "Admin", status: "published", date: "01/05/2024", views: 2341 },
];

export default function AdminBlogPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bài viết</h1>
          <p className="text-gray-600 mt-1">{posts.length} bài viết</p>
        </div>
        <Button>+ Viết bài mới</Button>
      </div>

      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tiêu đề</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tác giả</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Ngày đăng</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Lượt xem</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{p.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.author}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.status === "published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {p.status === "published" ? "Đã đăng" : "Bản nháp"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.date}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.views.toLocaleString()}</td>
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