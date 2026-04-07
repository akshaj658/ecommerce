import { createContext, useContext, useMemo, useState } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (!existingItem) {
        toast.success("Added to cart.");
        return [...prev, { ...product, productId: product.id, quantity: 1 }];
      }

      if (existingItem.quantity >= 10) {
        toast.info("You can only add up to 10 of this item.");
        return prev;
      }

      toast.success("Cart quantity updated.");
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  };

  const updateCartQuantity = (id, quantity) => {
    const nextQuantity = Math.max(0, Math.min(10, quantity));

    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id) return item;
        if (nextQuantity === 0) return [];
        return { ...item, quantity: nextQuantity };
      })
    );
  };

  const decreaseCartQuantity = (id) => {
    const target = cart.find((item) => item.id === id);
    if (!target) return;
    updateCartQuantity(id, target.quantity - 1);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    toast.info("Removed from cart.");
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateCartQuantity,
        decreaseCartQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
