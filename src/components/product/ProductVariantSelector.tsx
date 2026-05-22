"use client";

import { useState } from "react";

interface Variant {
  id: string;
  name: string;
  price: number;
  stock: number;
  attributes?: Record<string, string>;
}

interface ProductVariantSelectorProps {
  variants: Variant[];
  onSelect?: (variant: Variant) => void;
}

export function ProductVariantSelector({ variants, onSelect }: ProductVariantSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = (variant: Variant) => {
    setSelectedId(variant.id);
    onSelect?.(variant);
  };

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-gray-900">Phân loại:</h4>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => handleSelect(variant)}
            disabled={variant.stock === 0}
            className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
              selectedId === variant.id
                ? "border-primary bg-primary/10 text-primary"
                : variant.stock === 0
                  ? "border-gray-200 text-gray-300 cursor-not-allowed line-through"
                  : "border-gray-300 text-gray-700 hover:border-primary"
            }`}
          >
            {variant.name}
            {variant.stock === 0 && " (Hết)"}
          </button>
        ))}
      </div>
    </div>
  );
}