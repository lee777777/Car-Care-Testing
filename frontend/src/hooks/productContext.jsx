import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export function ProductProvider({ children }) {
  const [editingProduct, setEditingProduct] = useState(null);

  return (
    <ProductContext.Provider value={{ editingProduct, setEditingProduct }}>
      {children}
    </ProductContext.Provider>
  );
}