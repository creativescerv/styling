import { createContext, useContext, useState, type ReactNode } from "react";

export type CartItem = {
  slug: string;
  name: string;
  color: string;
  price: number;
  image?: string;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (slug: string, color: string) => void;
  updateQty: (slug: string, color: string, qty: number) => void;
  total: number;
  count: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  function addItem(item: Omit<CartItem, "qty">) {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === item.slug && i.color === item.color);
      if (existing) {
        return prev.map((i) =>
          i.slug === item.slug && i.color === item.color ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setDrawerOpen(true);
  }

  function removeItem(slug: string, color: string) {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.color === color)));
  }

  function updateQty(slug: string, color: string, qty: number) {
    if (qty <= 0) { removeItem(slug, color); return; }
    setItems((prev) =>
      prev.map((i) => i.slug === slug && i.color === color ? { ...i, qty } : i)
    );
  }

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{
      items, drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      addItem, removeItem, updateQty,
      total, count,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
