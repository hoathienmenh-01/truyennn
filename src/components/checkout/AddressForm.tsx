"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface AddressFormData {
  name: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  label?: string;
  isDefault?: boolean;
}

interface AddressFormProps {
  initialData?: Partial<AddressFormData>;
  onSubmit: (data: AddressFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function AddressForm({ initialData, onSubmit, onCancel, isLoading }: AddressFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit({
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      province: formData.get("province") as string,
      district: formData.get("district") as string,
      ward: formData.get("ward") as string,
      street: formData.get("street") as string,
      label: (formData.get("label") as string) || undefined,
      isDefault: formData.get("isDefault") === "on",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          name="name"
          label="Họ và tên"
          defaultValue={initialData?.name}
          required
          placeholder="Nguyễn Văn A"
        />
        <Input
          name="phone"
          label="Số điện thoại"
          defaultValue={initialData?.phone}
          required
          placeholder="0912345678"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          name="province"
          label="Tỉnh/Thành phố"
          defaultValue={initialData?.province}
          required
          placeholder="Hồ Chí Minh"
        />
        <Input
          name="district"
          label="Quận/Huyện"
          defaultValue={initialData?.district}
          required
          placeholder="Quận 1"
        />
        <Input
          name="ward"
          label="Phường/Xã"
          defaultValue={initialData?.ward}
          required
          placeholder="Bến Nghé"
        />
      </div>

      <Input
        name="street"
        label="Địa chỉ cụ thể"
        defaultValue={initialData?.street}
        required
        placeholder="123 Nguyễn Huệ"
      />

      <div className="flex items-center gap-4">
        <Input
          name="label"
          label="Nhãn (tùy chọn)"
          defaultValue={initialData?.label}
          placeholder="Nhà riêng, Công ty..."
        />
        <label className="flex items-center gap-2 mt-6 cursor-pointer">
          <input
            type="checkbox"
            name="isDefault"
            defaultChecked={initialData?.isDefault}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span className="text-sm text-gray-700">Đặt làm mặc định</span>
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Đang lưu..." : "Lưu địa chỉ"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Hủy
          </Button>
        )}
      </div>
    </form>
  );
}