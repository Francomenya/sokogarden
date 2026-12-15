import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const KEY = 'cart';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

// A stable id for a product. The photo file name is unique per upload,
// so it is a safe fallback when the table has no id column in the response.
export const getProductId = (product) =>
  product.product_id ?? product.id ?? product.product_photo ?? product.product_name;

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(load);

  // Save every change
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  // Keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setItems(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Functional updates always use the latest cart, so fast clicks are never lost
  const addToCart = (product) => {
    const id = getProductId(product);
    setItems((prev) =>
      prev.some((item) => item.id === id)
        ? prev.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...prev, { id, product, quantity: 1 }]
    );
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  };

  const removeFromCart = (id) => setItems((prev) => prev.filter((item) => item.id !== id));
  const clearCart = () => setItems([]);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = items.reduce(
    (sum, item) => sum + Number(item.product.product_cost) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
