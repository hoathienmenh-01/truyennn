import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cài đặt hệ thống</h1>
        <p className="text-gray-600 mt-1">Quản lý cấu hình website</p>
      </div>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin chung</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tên website</label>
            <input type="text" defaultValue="BookVerse" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email liên hệ</label>
            <input type="email" defaultValue="contact@bookverse.vn" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
            <input type="text" defaultValue="1900 1234" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
            <input type="text" defaultValue="123 Nguyễn Huệ, Q.1, TP.HCM" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title mặc định</label>
            <input type="text" defaultValue="BookVerse - Nhà sách trực tuyến" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
            <input type="text" defaultValue="BookVerse - Nền tảng thương mại điện tử sách hàng đầu Việt Nam" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cấu hình khác</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900">Bảo trì website</p>
              <p className="text-xs text-gray-500">Bật chế độ bảo trì, chỉ admin truy cập được</p>
            </div>
            <div className="w-10 h-6 bg-gray-200 rounded-full flex items-center px-0.5 cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full shadow"></div>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900">Đăng ký thành viên</p>
              <p className="text-xs text-gray-500">Cho phép người dùng đăng ký tài khoản mới</p>
            </div>
            <div className="w-10 h-6 bg-primary rounded-full flex items-center px-0.5 cursor-pointer justify-end">
              <div className="w-5 h-5 bg-white rounded-full shadow"></div>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button>Lưu thay đổi</Button>
      </div>
    </div>
  );
}