import { useEffect, useState } from "react";
import { useProducts } from "../hooks/productContext";

export default function EditProductModal() {
  const { editingProduct, setEditingProduct, updateProduct } = useProducts();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
      });
    }
  }, [editingProduct]);

  if (!editingProduct) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    updateProduct(editingProduct.id, {
      ...form,
      price: Number(form.price),
    });
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <form onSubmit={handleSubmit} style={{ background: "white", padding: 20 }}>
        <h2>Edit Product</h2>

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button type="submit">Save</button>
        <button type="button" onClick={() => setEditingProduct(null)}>
          Cancel
        </button>
      </form>
    </div>
  );
}