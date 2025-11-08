// context/ProductContext.tsx
import Api from "@/service/Api";
import { ProductProp } from "@/service/types/productType";
import React, { createContext, ReactNode, useEffect, useState } from "react";

interface ProductContextType {
  data: ProductProp[] | null;
  isLoading: boolean;
  refresh: () => void;
}

export const ProductContext = createContext<ProductContextType>({
  data: null,
  isLoading: false,
  refresh: () => {},
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ProductProp[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const response = await Api.get("/product");
      setData(response.data.data); // adjust based on your backend structure
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ProductContext.Provider value={{ data, isLoading, refresh: fetchData }}>
      {children}
    </ProductContext.Provider>
  );
};
