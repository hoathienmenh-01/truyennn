"use client";

interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  label?: string;
  isDefault?: boolean;
}

interface AddressSelectorProps {
  addresses: Address[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onAddNew?: () => void;
}

export function AddressSelector({ addresses, selectedId, onSelect, onAddNew }: AddressSelectorProps) {
  if (addresses.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-sm">Bạn chưa có địa chỉ nào</p>
        {onAddNew && (
          <button onClick={onAddNew} className="text-primary text-sm mt-2 hover:underline">
            + Thêm địa chỉ mới
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {addresses.map((addr) => (
        <label
          key={addr.id}
          className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
            selectedId === addr.id
              ? "border-primary bg-primary/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <input
            type="radio"
            name="address"
            value={addr.id}
            checked={selectedId === addr.id}
            onChange={() => onSelect(addr.id)}
            className="mt-1 w-4 h-4 text-primary focus:ring-primary"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{addr.name}</span>
              <span className="text-gray-500 text-sm">{addr.phone}</span>
              {addr.isDefault && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  Mặc định
                </span>
              )}
              {addr.label && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {addr.label}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {addr.street}, {addr.ward}, {addr.district}, {addr.province}
            </p>
          </div>
        </label>
      ))}
      {onAddNew && (
        <button
          onClick={onAddNew}
          className="w-full py-2 text-sm text-primary border border-dashed border-primary/30 rounded-lg hover:bg-primary/5"
        >
          + Thêm địa chỉ mới
        </button>
      )}
    </div>
  );
}