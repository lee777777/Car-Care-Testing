import { useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../services/api";
import { useProducts } from "../hooks/productContext";
import { getCustomErrorMessage } from "../utils/errorMessages"; // 🟢 Import your mapper

export function useProductMutations(params) {
  const queryClient = useQueryClient();
  const { setEditingProduct } = useProducts();

  // The shared key we want to invalidate across all mutations
  const targetQueryKey = ["products", params];

  // CREATE
  const createMutation = useMutation({
    mutationFn: async (data) => {
      const newProduct = { ...data, admin_user_id: 1 };
      const res = await API.post("/products", newProduct);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: targetQueryKey });
    },
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await API.delete(`/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: targetQueryKey });
    },
  
  });

  // UPDATE
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const res = await API.put(`/products/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: targetQueryKey });
      setEditingProduct(null); // Clear editing state on successful update
    },
  });

  return {
    createProduct: createMutation.mutate,
    deleteProduct: deleteMutation.mutate,
    updateProduct: (id, data) => updateMutation.mutate({ id, data }),
    // Combined loading state for any background action
    actionLoading: createMutation.isPending || deleteMutation.isPending || updateMutation.isPending,
    createError: createMutation.error ? getCustomErrorMessage(createMutation.error) : null,
  };
}