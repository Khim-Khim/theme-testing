// src/contexts/CartContext.tsx
import { ProductProp } from "@/service/types/productType";
import React, { createContext, ReactNode, useContext, useReducer } from "react";

type Product = {
  product: ProductProp;
};

type CartItem = { product: Product; qty: number };
type State = { items: CartItem[] };
type Action =
  | { type: "ADD"; product: Product }
  | { type: "REMOVE"; id: number }
  | { type: "INCREMENT"; id: number }
  | { type: "DECREMENT"; id: number }
  | { type: "CLEAR" };

const initialState: State = { items: [] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find(
        (i) => i.product.product.id === action.product.product.id
      );
      if (exists) {
        return {
          items: state.items.map((i) =>
            i.product.product.id === action.product.product.id
              ? { ...i, qty: i.qty + 1 }
              : i
          ),
        };
      }
      return { items: [...state.items, { product: action.product, qty: 1 }] };
    }
    case "INCREMENT":
      return {
        items: state.items.map((i) =>
          i.product.product.id === action.id ? { ...i, qty: i.qty + 1 } : i
        ),
      };
    case "DECREMENT":
      return {
        items: state.items
          .map((i) =>
            i.product.product.id === action.id
              ? { ...i, qty: Math.max(1, i.qty - 1) }
              : i
          )
          .filter(Boolean),
      };
    case "REMOVE":
      return {
        items: state.items.filter((i) => i.product.product.id !== action.id),
      };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

type ContextShape = {
  state: State;
  add: (p: Product) => void;
  remove: (id: number) => void;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  clear: () => void;
};

const CartContext = createContext<ContextShape | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const add = (p: Product) => dispatch({ type: "ADD", product: p });
  const remove = (id: number) => dispatch({ type: "REMOVE", id });
  const increment = (id: number) => dispatch({ type: "INCREMENT", id });
  const decrement = (id: number) => dispatch({ type: "DECREMENT", id });
  const clear = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{ state, add, remove, increment, decrement, clear }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
