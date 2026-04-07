// src/data/seed.js
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");
const Sales = require("../models/Sales");
const connectDB = require("../config/db");

const seedData = async () => {
  await connectDB();

  // ✅ Check if products already exist
  let products = await Product.find();

  if (products.length === 0) {
    products = await Product.insertMany([
      { name: "iPhone 13", category: "Mobile", price: 50000, stock: 5, brand: "Apple" },
      { name: "Samsung S21", category: "Mobile", price: 40000, stock: 15, brand: "Samsung" },
      { name: "Nike Shoes", category: "Footwear", price: 5000, stock: 3, brand: "Nike" },
      { name: "Laptop Dell", category: "Electronics", price: 60000, stock: 8, brand: "Dell" },
      { name: "Headphones", category: "Accessories", price: 2000, stock: 25, brand: "Boat" }
    ]);
  }

  // 🔥 ALWAYS add new sales (this grows data)
  const salesData = [];

  for (let i = 0; i < 20; i++) {
    const product = products[Math.floor(Math.random() * products.length)];
    const quantity = Math.ceil(Math.random() * 3);

    salesData.push({
      productId: product._id,
      quantity,
      totalAmount: product.price * quantity, // ✅ correct calculation
      date: new Date(Date.now() - Math.random() * 10 * 86400000), // spread dates
      storeLocation: "Hyderabad",
      paymentMethod: ["UPI", "Card", "Cash"][Math.floor(Math.random() * 3)]
    });
  }

  await Sales.insertMany(salesData);

  console.log("Data Added Successfully 🚀");
  process.exit();
};

seedData();