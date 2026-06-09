import { queryOptions } from "@tanstack/react-query";
import API from "../services/api";

export const createProductQueryOptions = (params) => {
  return queryOptions({
    queryKey: ["products", params],
    queryFn: async () => {
      try {
        const res = await API.get("/products", { params });
        return res.data;
      } catch (error) {
        //  Extract the exact message your Express API sent, fallback if network is dead
        const errorMessage = error.response?.data?.error || "Failed to fetch products";
        
        // Throw a clean string instance so TanStack Query can catch it
        throw new Error(errorMessage);
      }
    },
  });
};