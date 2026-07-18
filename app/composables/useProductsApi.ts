import type { Product } from "~/types/products";

export const useProductsApi = () => {
  const config = useRuntimeConfig();

  const getProducts = () => {
    return useFetch<Product[]>("/products", {
      baseURL: config.public.apiBase,
      server: false,
    });
  };

  return {
    getProducts,
  };
};
