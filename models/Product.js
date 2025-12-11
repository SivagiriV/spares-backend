const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  product_name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }, // image path
});

module.exports = mongoose.model("Product", ProductSchema);
