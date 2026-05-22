import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const categories = [
  { id: "1", name: "Văn học", slug: "van-hoc", products: 45, children: 3 },
  { id: "2", name: "Kỹ năng sống", slug: "ky-nang-song", products: 32, children: 2 },
  { id: "3", name: "Tâm lý học", slug: "tam-ly-hoc", products: 18, children: 0 },
  { id: "4", name: "Tâm linh", slug: "tam-linh", products: 12, children: 1 },
  { id: "5", name: "Kinh tế", slug: "kinh-te", products: 28, children: 2 },
];

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Danh mục</h1>
          <p className="text-gray-600 mt-1">{categories.length} danh mục</p>
        </div>
        <Button>+ Thêm danh mục</Button>
      </div>
      <Card className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tên danh mục</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Slug</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Danh mục con</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{c.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{c.slug}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{c.products}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{c.children}</td>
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