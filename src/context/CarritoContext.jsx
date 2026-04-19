import { createContext } from "react";
import { useCarrito } from "../hooks/useCarrito";

export const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const carrito = useCarrito();

  return (
    <CarritoContext.Provider value={carrito}>
      {children}
    </CarritoContext.Provider>
  );
};
