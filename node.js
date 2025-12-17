const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());


const filePath = "./Grocery.json";

let products = JSON.parse(fs.readFileSync(filePath, "utf-8"));


app.get("/", (req, res) => {
  res.send("Grocery Inventory API is running");
});

app.get("/api/products", (req, res) => {
  res.status(200).json({
    status: "success",
    results: products.length,
    data: products,
  });
});


app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      status: "fail",
      message: "Product not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: product,
  });
});

app.post("/api/products", (req, res) => {
  const newProduct = {
    id: Date.now(),
    ...req.body,
  };

  products.push(newProduct);

  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.status(201).json({
    status: "success",
    data: newProduct,
  });
});

app.put("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Product not found",
    });
  }

  products[index] = { ...products[index], ...req.body };

  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.status(200).json({
    status: "success",
    data: products[index],
  });
});

app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  products = products.filter((p) => p.id !== id);

  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));

  res.status(204).json({
    status: "success",
  });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
