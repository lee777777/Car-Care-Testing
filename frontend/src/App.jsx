import { ProductProvider } from "./hooks/productContext";
import ProductForm from "./components/productForm";
import ProductList from "./components/productList";
import EditProductModal from "./components/editProductModal";

export default function App() {
  return (
    <ProductProvider>
      <h1>Products Dashboard</h1>
      <ProductForm />
      <ProductList />
      <EditProductModal />
    </ProductProvider>
  );
}

