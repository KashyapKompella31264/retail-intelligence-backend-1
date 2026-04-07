// src/models/OrderStatus.js
const mongoose = require("mongoose");

const orderStatusSchema = new mongoose.Schema({
  orderId: { type: String, unique: true, required: true },
  customerName: { type: String, required: true },
  productName: { type: String, required: true },
  category: { type: String, required: true },
  deliveryStatus: {
    type: String,
    enum: ["Delivered", "Not Delivered"],
    required: true
  },
  estimatedDaysToDeliver: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("OrderStatus", orderStatusSchema);
