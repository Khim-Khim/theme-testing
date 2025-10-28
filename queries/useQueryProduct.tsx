import Api from "@/service/Api";
import { ProductProp } from "@/service/types/productType";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

// Define what data your context will provide
interface ProductContextType {
  products: ProductProp[];
  loading: boolean;
  error: string | null;
}

// Create the context (default value is undefined)
export const ProductContext = createContext<ProductContextType | undefined>(
  undefined
);

// Provider component
export const ProductProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<ProductProp[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // const response = await Api.get<ProductProp[]>("product");
        const response = await Api.get<{
          success: boolean;
          data: ProductProp[];
        }>("product");

        let data = response.data.data;
        console.log(" response.data:", data);
        setProducts(data);

        // let data = response.data;
        // console.log(" response.data:", data);
        // setProducts(data);
        
        return;
      } catch (err: any) {
        console.log("Fetch error:", err.message);
        setError("Failed to load products...");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductContext.Provider>
  );
};

// Custom hook for consuming the context easily

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
