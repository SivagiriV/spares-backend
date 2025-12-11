const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const Product = require("./models/Product");

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Mongo connection
mongoose
  .connect(
    "mongodb+srv://shivavenkatesan10_db_user:wLWZJZ0onI20m97Z@cluster0.9wq5olk.mongodb.net/sparesDB?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// POST API → add product
app.post("/products", upload.single("image"), async (req, res) => {
  try {
    const { product_name, price } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await Product.create({ product_name, price, image });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET API → list all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();

    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const productsWithImageUrl = products.map((item) => ({
      _id: item._id,
      product_name: item.product_name,
      price: item.price,
      image: item.image ? `${baseUrl}${item.image}` : null,
    }));

    res.json(productsWithImageUrl);
  } catch (err) {
    res.status(500).json({ error: "Error fetching products" });
  }
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
