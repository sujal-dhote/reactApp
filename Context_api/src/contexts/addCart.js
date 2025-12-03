import { createContext, useContext } from "react";  

export const CartContext = createContext({
carts: [
    {
        id:1,
        name: "Sample Item",
        price: 100  
    }
],
  addToCart: (item) => {},
  updateCart: (id, item) => {},
  removeFromCart: (id) => {},
  clearCart: (items) => {},
});

export const useCart = () => {
  return useContext(CartContext);
}

export const CartProvider = CartContext.Provider;