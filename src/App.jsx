import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import AddProduct from "./AddProduct";
import ProductList from "./ProductList";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1 className="title">📦 Product Inventory Dashboard</h1>

      <AddProduct fetchProducts={fetchProducts} />
      <ProductList products={products} fetchProducts={fetchProducts} />
    </div>
  );
}

export default App;