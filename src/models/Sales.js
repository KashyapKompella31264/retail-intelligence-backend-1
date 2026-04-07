// src/models/Sales.js
const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  quantity: Number,
  totalAmount: Number,
  date: { type: Date, default: Date.now },
  storeLocation: String,
  paymentMethod: String
});

module.exports = mongoose.model("Sales", salesSchema);