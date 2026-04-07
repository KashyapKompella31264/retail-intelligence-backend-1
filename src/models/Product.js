// src/models/Product.js
// Migration-safe: keeps legacy 'category' (String) field
// and adds 'categoryId' (ObjectId ref → Category) for normalized lookups
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name:       { type: String, required: true, trim: true },
    // ── NORMALIZED FK (equivalent to SQL category_id FK) ──────────────────
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      index: true           // Index for fast JOIN-equivalent populate queries
    },
    // ── LEGACY field kept for backward compatibility ───────────────────────
    category:   { type: String, trim: true },
    // ── Product details ────────────────────────────────────────────────────
    price:      { type: Number, required: true, min: 0 },
    stock:      { type: Number, required: true, min: 0, default: 0 },
    brand:      { type: String, trim: true },
    sku:        { type: String, unique: true, sparse: true, trim: true },
    createdAt:  { type: Date, default: Date.now }
  },
  { timestamps: true }
);

// Compound index: fast queries filtered by category + price
productSchema.index({ categoryId: 1, price: 1 });

module.exports = mongoose.model("Product", productSchema);