import { useState, useEffect } from "react";
import { useProducts } from "../hooks/productContext";
import { useProductMutations } from "../hooks/useProductMutations";

export default function ProductForm({ params }) {
  const { createProduct, actionLoading, createError } = useProductMutations(params);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  // 🟢 FIXED: Safely listen to backend errors without causing infinite render loops
  useEffect(() => {
    if (createError) {
      setErrorMessage(createError);
    }
  }, [createError]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (actionLoading) return;

    // 🟢 FIXED: Added return statement to block empty submissions
    if (!form.name.trim() || !form.description.trim() || !form.price.toString().trim()){
       setErrorMessage('Please fill out all Fields!');
       return; 
    }

    createProduct({
      ...form,
      price: Number(form.price),
    });

    // Reset the form
    setForm({ name: "", description: "", price: "" });
  };

  return (
    <div>
      <br/>
      {errorMessage && (
        <div style={{ color: "red", backgroundColor: "#ffe6e6", padding: "8px", borderRadius: "4px", fontSize: "14px", marginBottom: "10px" }}>
           ⚠️ {errorMessage}
        </div>
      )}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 300 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          disabled={actionLoading}
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          disabled={actionLoading}
        />

        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          disabled={actionLoading}
        />

        <button type="submit" disabled={actionLoading}>
          {actionLoading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}