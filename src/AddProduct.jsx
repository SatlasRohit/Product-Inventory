import { useState } from "react";
import axios from "axios";

function AddProduct({ fetchProducts }) {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    category: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/products", product);

    setProduct({
      name: "",
      price: "",
      quantity: "",
      category: ""
    });

    fetchProducts(); // 🔥 refresh table instantly
  };

  return (
    <div className="card">
      <h3>Add Product</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={product.name}
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <input
          name="price"
          value={product.price}
          placeholder="Price"
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          value={product.quantity}
          placeholder="Quantity"
          onChange={handleChange}
          required
        />
        <input
          name="category"
          value={product.category}
          placeholder="Category"
          onChange={handleChange}
          required
        />
        <button className="btn-primary">Add</button>
      </form>
    </div>
  );
}

export default AddProduct;