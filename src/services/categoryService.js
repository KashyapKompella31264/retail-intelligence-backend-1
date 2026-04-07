// src/services/categoryService.js
const Category = require("../models/Category");
const Product = require("../models/Product");

// All categories
exports.getAllCategories = async () => {
  return await Product.aggregate([
    {
      $lookup: {
        from: "categories",           // collection name
        localField: "categoryId",
        foreignField: "_id",
        as: "categoryInfo"
      }
    },
    { $unwind: "$categoryInfo" },
    {
      $group: {
        _id: "$categoryInfo.name",
        count: { $sum: 1 }
      }
    }
  ]);
};

// Single category by slug (e.g. "electronics")
exports.getCategoryBySlug = async (slug) => {
  return await Category.findOne({ slug: slug.toLowerCase() });
};

// All products under a specific category (populated)
exports.getProductsByCategory = async (category) => {
  return await Product.aggregate([
    {
      $lookup: {
        from: "categories",
        localField: "categoryId",
        foreignField: "_id",
        as: "categoryInfo"
      }
    },
    { $unwind: "$categoryInfo" },
    {
      $match: {
        "categoryInfo.name": { $regex: category, $options: "i" }
      }
    },
    { $limit: 5 }
  ]);
};

// Category-wise product count summary
exports.getCategorySummary = async () => {
  return await Product.aggregate([
    { $match: { categoryId: { $exists: true } } },
    {
      $group: {
        _id: "$categoryId",
        totalProducts: { $sum: 1 },
        totalStock:    { $sum: "$stock" },
        avgPrice:      { $avg: "$price" },
        minPrice:      { $min: "$price" },
        maxPrice:      { $max: "$price" }
      }
    },
    {
      $lookup: {
        from:         "categories",
        localField:   "_id",
        foreignField: "_id",
        as:           "category"
      }
    },
    { $unwind: "$category" },
    {
      $project: {
        _id:           0,
        category:      "$category.name",
        slug:          "$category.slug",
        totalProducts: 1,
        totalStock:    1,
        avgPrice:      { $round: ["$avgPrice", 2] },
        minPrice:      1,
        maxPrice:      1
      }
    },
    { $sort: { category: 1 } }
  ]);
};

// Top stocked category
exports.getTopStockedCategory = async () => {
  const results = await exports.getCategorySummary();
  return results.sort((a, b) => b.totalStock - a.totalStock)[0];
};

// Low stock products across all categories (stock < threshold)
exports.getLowStockByCategory = async (threshold = 10) => {
  return await Product.aggregate([
    { $match: { stock: { $lt: threshold }, categoryId: { $exists: true } } },
    {
      $lookup: {
        from:         "categories",
        localField:   "categoryId",
        foreignField: "_id",
        as:           "category"
      }
    },
    { $unwind: "$category" },
    {
      $project: {
        name:     1,
        stock:    1,
        price:    1,
        brand:    1,
        category: "$category.name"
      }
    },
    { $sort: { stock: 1 } }
  ]);
};
