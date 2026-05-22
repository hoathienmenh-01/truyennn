import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Thông tin cá nhân</h1>
        <p className="text-gray-600 mt-1">Quản lý thông tin tài khoản của bạn</p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-3xl">N</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Ảnh đại diện</h2>
            <p className="text-sm text-gray-500 mt-1">
              JPG, PNG hoặc WebP. Tối đa 2MB.
            </p>
            <div className="flex gap-3 mt-3">
              <Button variant="outline" size="sm">
                Tải ảnh lên
              </Button>
              <Button variant="ghost" size="sm" className="text-red-600">
                Xóa
              </Button>
            </div>
          </div>
        </div>

        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Họ và tên
              </label>
              <Input id="name" defaultValue="Nguyễn Văn A" />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <Input id="email" type="email" defaultValue="nguyenvana@example.com" disabled />
              <p className="text-xs text-gray-500 mt-1">
                Email không thể thay đổi. Liên hệ hỗ trợ nếu cần.
              </p>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Số điện thoại
              </label>
              <Input id="phone" type="tel" defaultValue="0912345678" />
            </div>

            <div>
              <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-1">
                Ngày sinh
              </label>
              <Input id="dob" type="date" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Giới tính
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" className="text-primary" defaultChecked />
                <span className="text-sm text-gray-700">Nam</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" className="text-primary" />
                <span className="text-sm text-gray-700">Nữ</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="gender" className="text-primary" />
                <span className="text-sm text-gray-700">Khác</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <Button type="submit">Lưu thay đổi</Button>
            <Button variant="outline" type="button">
              Hủy
            </Button>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Đổi mật khẩu</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Mật khẩu hiện tại
            </label>
            <Input id="currentPassword" type="password" />
          </div>
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Mật khẩu mới
            </label>
            <Input id="newPassword" type="password" />
          </div>
          <div>
            <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700 mb-1">
              Xác nhận mật khẩu mới
            </label>
            <Input id="confirmNewPassword" type="password" />
          </div>
          <Button type="submit">Đổi mật khẩu</Button>
        </form>
      </Card>
    </div>
  );
}