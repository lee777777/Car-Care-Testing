import { useProducts } from "../hooks/productContext";
import { memo } from 'react';

export const ProductItem = memo(function ProductItem({ product, onEdit, onDelete }) {
  console.log(`Rendering individual item: ${product.name}`);
  return (
    <div style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>{product.price}</p>

      <button onClick={() => onEdit(product)}>Edit</button>
      <button onClick={() => onDelete(product.id)}>Delete</button>
    </div>
  );
});
