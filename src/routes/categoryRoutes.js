// src/routes/categoryRoutes.js
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const service = require("../services/categoryService");

// GET /api/categories — all categories
router.get("/", async (req, res) => {
  try {
    const data = await service.getAllCategories();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/categories/summary — category-wise product stats
router.get("/summary", async (req, res) => {
  try {
    const data = await service.getCategorySummary();
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/categories/low-stock?threshold=10 — low stock products by category
router.get("/low-stock", async (req, res) => {
  try {
    const threshold = parseInt(req.query.threshold) || 10;
    const data = await service.getLowStockByCategory(threshold);
    res.json({ success: true, count: data.length, threshold, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/categories/:slug — single category + its products
router.get("/:slug", async (req, res) => {
  try {
    const category = await service.getCategoryBySlug(req.params.slug);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    const products = await service.getProductsByCategory(category._id);
    res.json({
      success: true,
      category: { name: category.name, slug: category.slug, description: category.description },
      productCount: products.length,
      products
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
