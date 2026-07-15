import { createContext, useContext, useEffect, useState } from "react";

import { addToCart as addProductToCart, getCart } from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [cartLoading, setCartLoading] = useState(false);

  const refreshCart = async () => {
    if (!user || user.role !== "customer") {
      setCartCount(0);
      return null;
    }

    try {
      setCartLoading(true);
      const data = await getCart();
      const cart = data.cart;
      setCartCount((cart?.items || []).reduce((total, item) => total + item.quantity, 0));
      return cart;
    } catch {
      setCartCount(0);
      return null;
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    const data = await addProductToCart(productId, quantity);
    await refreshCart();
    return data;
  };

  useEffect(() => {
    refreshCart();
  }, [user]);

  return (
    <CartContext.Provider value={{ cartCount, cartLoading, refreshCart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
