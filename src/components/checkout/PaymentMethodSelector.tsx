"use client";

interface PaymentMethod {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

interface PaymentMethodSelectorProps {
  methods: PaymentMethod[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function PaymentMethodSelector({ methods, selectedId, onSelect }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-3">
      {methods.map((method) => (
        <label
          key={method.id}
          className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
            selectedId === method.id
              ? "border-primary bg-primary/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <input
            type="radio"
            name="paymentMethod"
            value={method.id}
            checked={selectedId === method.id}
            onChange={() => onSelect(method.id)}
            className="w-4 h-4 text-primary focus:ring-primary"
          />
          <div className="flex-1">
            <p className="font-medium text-gray-900">{method.name}</p>
            {method.description && (
              <p className="text-sm text-gray-500 mt-0.5">{method.description}</p>
            )}
          </div>
        </label>
      ))}
    </div>
  );
}