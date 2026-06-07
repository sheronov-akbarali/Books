import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "bookstore_cart";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find((i) => i._id === action.book._id);
      if (exists) {
        return state.map((i) =>
          i._id === action.book._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...state, { ...action.book, quantity: 1 }];
    }
    case "REMOVE":
      return state.filter((i) => i._id !== action.id);
    case "INCREMENT":
      return state.map((i) =>
        i._id === action.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    case "DECREMENT":
      return state.map((i) =>
        i._id === action.id
          ? { ...i, quantity: Math.max(1, i.quantity - 1) }
          : i
      );
    case "CLEAR":
      return [];
    case "LOAD":
      return action.payload;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart    = (book) => dispatch({ type: "ADD", book });
  const removeItem   = (id)   => dispatch({ type: "REMOVE", id });
  const increment    = (id)   => dispatch({ type: "INCREMENT", id });
  const decrement    = (id)   => dispatch({ type: "DECREMENT", id });
  const clearCart    = ()     => dispatch({ type: "CLEAR" });

  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);
  const subtotal  = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const isInCart  = (id) => cart.some((i) => i._id === id);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeItem, increment, decrement, clearCart, itemCount, subtotal, isInCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
