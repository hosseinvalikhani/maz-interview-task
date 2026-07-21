import type { Product } from "~/types/products";

export const useProductsDetail = (id: string) => {
  const config = useRuntimeConfig();

  const getProductById = () => {
    return useFetch<Product>(`/products/${id}`, {
      baseURL: config.public.apiBase,
      server: false,
    });
  };

  return {
    getProductById,
  };
};
