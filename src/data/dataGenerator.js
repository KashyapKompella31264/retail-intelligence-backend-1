// src/data/dataGenerator.js
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");
const Sales = require("../models/Sales");
const connectDB = require("../config/db");

const generateData = async () => {
  await connectDB();

  const products = await Product.find();

  if (products.length === 0) {
    console.log("No products found. Run seed first.");
    process.exit();
  }

  const salesData = [];

  for (let i = 0; i < 50; i++) {
    const product = products[Math.floor(Math.random() * products.length)];
    const quantity = Math.ceil(Math.random() * 5);

    salesData.push({
      productId: product._id,
      quantity,
      totalAmount: product.price * quantity,
      date: new Date(Date.now() - Math.random() * 30 * 86400000),
      storeLocation: ["Hyderabad", "Bangalore", "Chennai"][Math.floor(Math.random() * 3)],
      paymentMethod: ["UPI", "Card", "Cash"][Math.floor(Math.random() * 3)]
    });
  }

  await Sales.insertMany(salesData);

  console.log("More data generated 📊");
  process.exit();
};

generateData();