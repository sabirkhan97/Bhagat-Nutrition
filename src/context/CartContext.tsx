import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { products } from '../lib/productUtils';
import type { CartItem, Product } from '../lib/types';

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number, variant?: string) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  removeItem: (productId: string, variant: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_KEY = 'bhagat-cart-v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>(CART_KEY, []);
  const [isOpen, setIsOpen] = useState(false);

  const validItems = items.filter((item) => products.some((product) => product.id === item.productId));
  const count = validItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = validItems.reduce((sum, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const addItem = (product: Product, quantity = 1, variant = 'Standard') => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.id && item.variant === variant);
      if (existing) return current.map((item) => item === existing ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { productId: product.id, quantity, variant }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (productId: string, variant: string, quantity: number) => {
    setItems((current) => quantity < 1
      ? current.filter((item) => !(item.productId === productId && item.variant === variant))
      : current.map((item) => item.productId === productId && item.variant === variant ? { ...item, quantity } : item));
  };

  const removeItem = (productId: string, variant: string) => {
    setItems((current) => current.filter((item) => !(item.productId === productId && item.variant === variant)));
  };

  const value = useMemo(() => ({
    items: validItems,
    count,
    subtotal,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart: () => setItems([]),
  }), [validItems, count, subtotal, isOpen, setItems]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
