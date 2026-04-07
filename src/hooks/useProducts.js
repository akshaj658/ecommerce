import { useCallback, useEffect, useState } from "react";
import { getCategories, getProducts } from "../services/api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [productList, categoryList] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(productList);
      setCategories(categoryList);
    } catch (err) {
      setError("We couldn't load products right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    categories,
    loading,
    error,
    refetch: loadProducts,
  };
}
