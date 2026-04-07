// src/data/seedOrders.js
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const OrderStatus = require("../models/OrderStatus");

const orders = [
  { orderId: "ORD001", customerName: "Priya Sharma",       productName: "iPhone 15 Pro",          category: "Electronics",      deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD002", customerName: "Rahul Mehta",        productName: "Nike Air Max 270",        category: "Footwear",         deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 3  },
  { orderId: "ORD003", customerName: "Ananya Iyer",        productName: "Levi's Slim Fit Jeans",   category: "Clothing",         deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD004", customerName: "Karan Patel",        productName: "Dyson V11 Vacuum",        category: "Home Appliances",  deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 7  },
  { orderId: "ORD005", customerName: "Sneha Reddy",        productName: "Samsung 65\" 4K TV",      category: "Electronics",      deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD006", customerName: "Vikram Nair",        productName: "Whey Protein 2kg",        category: "Health & Fitness", deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 2  },
  { orderId: "ORD007", customerName: "Meera Joshi",        productName: "Wooden Bookshelf",        category: "Furniture",        deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD008", customerName: "Arjun Singh",        productName: "Boat Wireless Earbuds",   category: "Electronics",      deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 5  },
  { orderId: "ORD009", customerName: "Pooja Gupta",        productName: "Instant Pot 6Qt",         category: "Kitchen",          deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD010", customerName: "Rohit Verma",        productName: "Adidas Track Suit",       category: "Clothing",         deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 4  },
  { orderId: "ORD011", customerName: "Divya Pillai",       productName: "Canon EOS R50 Camera",    category: "Electronics",      deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD012", customerName: "Aakash Rao",         productName: "Memory Foam Mattress",    category: "Furniture",        deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 10 },
  { orderId: "ORD013", customerName: "Kavya Nambiar",      productName: "The Alchemist (Book)",    category: "Books",            deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD014", customerName: "Siddharth Kapoor",   productName: "MI Smart Watch",          category: "Electronics",      deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 1  },
  { orderId: "ORD015", customerName: "Tanvi Desai",        productName: "Face Serum Set",          category: "Beauty",           deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD016", customerName: "Manish Tiwari",      productName: "Gaming Chair",            category: "Furniture",        deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 6  },
  { orderId: "ORD017", customerName: "Ritu Saxena",        productName: "Kurta Set (Women)",       category: "Clothing",         deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD018", customerName: "Abhijeet Kulkarni",  productName: "Air Purifier",            category: "Home Appliances",  deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 8  },
  { orderId: "ORD019", customerName: "Shruti Bhat",        productName: "Yoga Mat + Block Set",    category: "Health & Fitness", deliveryStatus: "Delivered",     estimatedDaysToDeliver: 0  },
  { orderId: "ORD020", customerName: "Nikhil Choudhary",   productName: "Dell Inspiron Laptop",    category: "Electronics",      deliveryStatus: "Not Delivered", estimatedDaysToDeliver: 9  }
];

const seedOrders = async () => {
  await connectDB();

  const existing = await OrderStatus.countDocuments();
  if (existing > 0) {
    console.log(`Orders already seeded (${existing} records found). Skipping.`);
    process.exit();
  }

  await OrderStatus.insertMany(orders);
  console.log(`✅ ${orders.length} orders seeded successfully!`);
  process.exit();
};

seedOrders();
