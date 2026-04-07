// src/services/chatService.js
const Sales = require("../models/Sales");
const Product = require("../models/Product");

exports.getTopProducts = async () => {
  const result = await Sales.aggregate([
    { $group: { _id: "$productId", totalSold: { $sum: "$quantity" } } },
    { $sort: { totalSold: -1 } },
    { $limit: 3 }
  ]);

  const populated = await Product.populate(result, { path: "_id" });

  return populated.map(p => ({
  label: p._id.name,
  value: p.totalSold
}));
};

exports.getSalesSummary = async () => {
  const result = await Sales.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$totalAmount" },
        totalOrders: { $sum: 1 }
      }
    }
  ]);

  return result[0];
};

exports.getRestock = async () => {
  const products = await Product.find({ stock: { $lt: 10 } });

  return products.map(p => ({
  label: p.name,
  value: p.stock
}));
};
exports.getRecommendations = async () => {
  const result = await Sales.aggregate([
    { $group: { _id: "$productId", totalSold: { $sum: "$quantity" } } },
    { $sort: { totalSold: -1 } },
    { $limit: 3 }
  ]);

  const populated = await Product.populate(result, { path: "_id" });

  return populated.map(p => ({
    label: p._id.name,
    value: p.totalSold
  }));
};

exports.getBestSalesDay = async () => {
  const result = await Sales.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
        totalSales: { $sum: "$totalAmount" }
      }
    },
    { $sort: { totalSales: -1 } },
    { $limit: 1 }
  ]);

  return result.map(r => ({
    label: r._id,
    value: r.totalSales
  }));
};

exports.getPaymentAnalysis = async () => {
  const result = await Sales.aggregate([
    {
      $group: {
        _id: "$paymentMethod",
        total: { $sum: 1 }
      }
    },
    { $sort: { total: -1 } }
  ]);

  return result.map(r => ({
    label: r._id,
    value: r.total
  }));
};


exports.getSalesTrend = async () => {
  const result = await Sales.aggregate([
  {
    $group: {
      _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
      totalSales: { $sum: "$totalAmount" }
    }
  },
  { $sort: { _id: 1 } }
]);

return result.map(r => ({
  label: r._id,
  value: r.totalSales
}));
};
exports.getProductsByPrice = async (min, max) => {
  return await Product.find({
    price: { $gte: min, $lte: max }
  }).limit(5);
};
exports.getAllCategories = async () => {
  return await Product.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } }
  ]);
};

exports.getProductsByCategory = async (category) => {
  return await Product.find({
    category: new RegExp(category, "i")
  }).limit(5);
};
exports.getBestDay = async () => {
  const result = await Sales.aggregate([
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$date" }
        },
        totalSales: { $sum: "$totalAmount" }
      }
    },
    { $sort: { totalSales: -1 } },
    { $limit: 1 }
  ]);

  return result[0];
};