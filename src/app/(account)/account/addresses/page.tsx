import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const addresses = [
  {
    id: "1",
    name: "Nguyễn Văn A",
    phone: "0912345678",
    province: "TP. Hồ Chí Minh",
    district: "Quận 1",
    ward: "Phường Bến Nghé",
    street: "123 Nguyễn Huệ",
    isDefault: true,
    label: "Nhà riêng",
  },
  {
    id: "2",
    name: "Nguyễn Văn A",
    phone: "0987654321",
    province: "TP. Hồ Chí Minh",
    district: "Quận 7",
    ward: "Phường Tân Phong",
    street: "456 Nguyễn Thị Thập",
    isDefault: false,
    label: "Công ty",
  },
];

export default function AddressesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sổ địa chỉ</h1>
          <p className="text-gray-600 mt-1">Quản lý địa chỉ giao hàng của bạn</p>
        </div>
        <Button>Thêm địa chỉ mới</Button>
      </div>

      {addresses.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có địa chỉ nào</h3>
          <p className="text-gray-500 mb-6">Thêm địa chỉ giao hàng để dễ dàng đặt hàng hơn.</p>
          <Button>Thêm địa chỉ mới</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <Card key={address.id} className="p-5 relative">
              {address.isDefault && (
                <Badge variant="primary" size="sm" className="absolute top-4 right-4">
                  Mặc định
                </Badge>
              )}
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{address.name}</h3>
                    {address.label && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                        {address.label}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">{address.phone}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 ml-[52px]">
                {address.street}, {address.ward}, {address.district}, {address.province}
              </p>
              <div className="flex gap-2 mt-4 ml-[52px]">
                <Button variant="outline" size="sm">
                  Chỉnh sửa
                </Button>
                {!address.isDefault && (
                  <Button variant="ghost" size="sm" className="text-red-600">
                    Xóa
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}