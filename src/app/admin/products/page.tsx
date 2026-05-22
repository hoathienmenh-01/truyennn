import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const products = [
  { id: "1", name: "Đắc Nhân Tâm", sku: "SKU-001", price: "120.000₫", stock: 45, category: "Kỹ năng sống", status: "active" },
  { id: "2", name: "Nhà Giả Kim", sku: "SKU-002", price: "85.000₫", stock: 32, category: "Văn học", status: "active" },
  { id: "3", name: "Tư Duy Nhanh Và Chậm", sku: "SKU-003", price: "195.000₫", stock: 18, category: "Tâm lý học", status: "active" },
  { id: "4", name: "Muôn Kiếp Nhân Sinh", sku: "SKU-004", price: "160.000₫", stock: 0, category: "Tâm linh", status: "inactive" },
  { id: "5", name: "Cây Cam Ngọt", sku: "SKU-005", price: "100.000₫", stock: 5, category: "Văn học", status: "active" },
];

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sản phẩm</h1>
          <p className="text-gray-600 mt-1">{products.length} sản phẩm</p>
        </div>
        <a href="/admin/products/new">
          <Button>+ Thêm sản phẩm</Button>
        </a>
      </div>

      <Card className="p-5">
        <div className="flex gap-4 mb-4">
          <input type="text" placeholder="Tìm kiếm sản phẩm..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>Tất cả danh mục</option>
            <option>Kỹ năng sống</option>
            <option>Văn học</option>
            <option>Tâm lý học</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>Tất cả trạng thái</option>
            <option>Đang bán</option>
            <option>Ngừng bán</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">SKU</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Giá</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Tồn kho</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Danh mục</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{p.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.sku}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{p.price}</td>
                  <td className="py-3 px-4">
                    <span className={`text-sm font-medium ${p.stock === 0 ? "text-red-600" : p.stock <= 5 ? "text-yellow-600" : "text-green-600"}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">{p.category}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                      {p.status === "active" ? "Đang bán" : "Ngừng bán"}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <a href={`/admin/products/${p.id}/edit`} className="text-sm text-primary hover:underline">Sửa</a>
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