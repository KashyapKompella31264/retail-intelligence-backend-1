// src/routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const service = require("../services/orderService");

// GET /api/orders — all orders
router.get("/", async (req, res) => {
  try {
    const data = await service.getAllOrders();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/pending — not delivered orders
router.get("/pending", async (req, res) => {
  try {
    const data = await service.getPendingOrders();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/delivered — delivered orders
router.get("/delivered", async (req, res) => {
  try {
    const data = await service.getDeliveredOrders();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/summary — delivery status counts
router.get("/summary", async (req, res) => {
  try {
    const summary = await service.getDeliverySummary();
    const avgDays = await service.getAvgDeliveryDays();
    res.json({ success: true, summary, avgEstimatedDays: avgDays });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/category/:name — orders by category
router.get("/category/:name", async (req, res) => {
  try {
    const data = await service.getOrdersByCategory(req.params.name);
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/:id — single order by Order ID (e.g. ORD001)
router.get("/:id", async (req, res) => {
  try {
    const order = await service.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
