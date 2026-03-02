const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let products = [];

// CREATE
app.post("/api/products", (req, res) => {
  const newProduct = {
    id: Date.now(),
    ...req.body
  };
  products.push(newProduct);
  res.json(newProduct);
});

// READ
app.get("/api/products", (req, res) => {
  res.json(products);
});

// SEARCH
app.get("/api/products/search/:name", (req, res) => {
  const result = products.filter(p =>
    p.name.toLowerCase().includes(req.params.name.toLowerCase())
  );
  res.json(result);
});

// UPDATE
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.map(p =>
    p.id === id ? { ...p, ...req.body } : p
  );
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});