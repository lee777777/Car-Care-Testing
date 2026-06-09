import { useQuery } from "@tanstack/react-query";
import { useProducts } from "../hooks/productContext";
import { createProductQueryOptions } from "../queryOptions/createProductsQueryOptions";
import { useProductMutations } from "../hooks/useProductMutations";
import {ProductItem} from "./productItem";

function ProductList({ params }) {
  // 1. Fetch data directly using query options
  const { data: products = [], isLoading, error } = useQuery(createProductQueryOptions(params));
  
  // 2. Fetch mutation actions
  const { deleteProduct, actionLoading } = useProductMutations(params);
  
  // 3. Get UI state from context
  const { setEditingProduct } = useProducts();

  if (isLoading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products!</div>;

  return (
    <div style={{ opacity: actionLoading ? 0.7 : 1 }}>
      {actionLoading && <p style={{ color: "blue" }}>Updating list...</p>}
      
      {products.map((p) => (
        <ProductItem 
          key={p.id} 
          product={p} 
          onEdit={setEditingProduct} 
          onDelete={deleteProduct} 
        />
      ))}
    </div>
  );
}

export default ProductList;