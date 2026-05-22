import { useCartStore } from "@/stores/cart-store";
import { useCallback } from "react";

export function useCart() {
  const store = useCartStore();

  const addToCart = useCallback(
    (item: {
      productId: string;
      variantId: string | null;
      name: string;
      variantName: string | null;
      price: number;
      image: string;
      quantity: number;
      maxQuantity: number;
    }) => {
      store.addItem(item);
      store.openCart();
    },
    [store]
  );

  const removeFromCart = useCallback(
    (productId: string, variantId: string | null) => {
      store.removeItem(productId, variantId);
    },
    [store]
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string | null, quantity: number) => {
      store.updateQuantity(productId, variantId, quantity);
    },
    [store]
  );

  return {
    items: store.items,
    isOpen: store.isOpen,
    itemCount: store.getItemCount(),
    subtotal: store.getSubtotal(),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart: store.clearCart,
    openCart: store.openCart,
    closeCart: store.closeCart,
    toggleCart: store.toggleCart,
  };
}