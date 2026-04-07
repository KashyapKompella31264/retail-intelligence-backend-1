// src/services/orderService.js
const OrderStatus = require("../models/OrderStatus");

// All orders
exports.getAllOrders = async () => {
  return await OrderStatus.find().sort({ orderId: 1 });
};

// Only pending (not delivered) orders
exports.getPendingOrders = async () => {
  return await OrderStatus.find({ deliveryStatus: "Not Delivered" }).sort({ estimatedDaysToDeliver: 1 });
};

// Only delivered orders
exports.getDeliveredOrders = async () => {
  return await OrderStatus.find({ deliveryStatus: "Delivered" });
};

// Orders by category
exports.getOrdersByCategory = async (category) => {
  return await OrderStatus.find({ category: new RegExp(category, "i") });
};

// Delivery summary count
exports.getDeliverySummary = async () => {
  const result = await OrderStatus.aggregate([
    { $group: { _id: "$deliveryStatus", count: { $sum: 1 } } }
  ]);
  return result;
};

// Average estimated days for pending orders
exports.getAvgDeliveryDays = async () => {
  const result = await OrderStatus.aggregate([
    { $match: { deliveryStatus: "Not Delivered" } },
    { $group: { _id: null, avgDays: { $avg: "$estimatedDaysToDeliver" } } }
  ]);
  return result[0] ? parseFloat(result[0].avgDays.toFixed(1)) : 0;
};

// Lookup order by ID
exports.getOrderById = async (orderId) => {
  return await OrderStatus.findOne({ orderId: orderId.toUpperCase() });
};
