// src/data/seedCategories.js
// Seeds 8 categories + 5 products each (40 total)
// Migration-safe: skips if data already exists
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Category = require("../models/Category");
const Product = require("../models/Product");

// ─── 8 CATEGORIES ────────────────────────────────────────────────────────────
const categoriesData = [
  { name: "Electronics",  slug: "electronics",  description: "Gadgets, devices and consumer electronics" },
  { name: "Footwear",     slug: "footwear",      description: "Shoes, sandals, sneakers and boots" },
  { name: "Accessories",  slug: "accessories",   description: "Bags, watches, sunglasses and wallets" },
  { name: "Home",         slug: "home",          description: "Home appliances and furniture" },
  { name: "Kitchen",      slug: "kitchen",       description: "Cookware, appliances and kitchen tools" },
  { name: "Fashion",      slug: "fashion",       description: "Clothing, ethnic wear and western outfits" },
  { name: "Sports",       slug: "sports",        description: "Fitness gear, equipment and supplements" },
  { name: "Books",        slug: "books",         description: "Fiction, self-help and educational books" }
];

// ─── 5 PRODUCTS PER CATEGORY (keyed by category name) ───────────────────────
const productsByCategory = {
  Electronics: [
    { name: "iPhone 15 Pro",              price: 134900, stock: 12,  brand: "Apple",   sku: "EL-001" },
    { name: "Samsung Galaxy S24",         price:  79999, stock: 20,  brand: "Samsung", sku: "EL-002" },
    { name: "Sony WH-1000XM5 Headphones", price:  24990, stock: 35,  brand: "Sony",    sku: "EL-003" },
    { name: "Canon EOS R50 Camera",       price:  52000, stock: 8,   brand: "Canon",   sku: "EL-004" },
    { name: "Dell Inspiron 15 Laptop",    price:  58000, stock: 15,  brand: "Dell",    sku: "EL-005" }
  ],
  Footwear: [
    { name: "Nike Air Max 270",           price:   9995, stock: 40,  brand: "Nike",    sku: "FW-001" },
    { name: "Adidas Ultraboost 23",       price:  11999, stock: 30,  brand: "Adidas",  sku: "FW-002" },
    { name: "Puma RS-X Sneakers",         price:   6999, stock: 25,  brand: "Puma",    sku: "FW-003" },
    { name: "Bata Formal Leather Shoes",  price:   3499, stock: 50,  brand: "Bata",    sku: "FW-004" },
    { name: "Skechers Go Walk 6",         price:   5499, stock: 22,  brand: "Skechers",sku: "FW-005" }
  ],
  Accessories: [
    { name: "Ray-Ban Aviator Sunglasses", price:   5990, stock: 18,  brand: "Ray-Ban", sku: "AC-001" },
    { name: "Fossil Gen 6 Smartwatch",    price:  18999, stock: 10,  brand: "Fossil",  sku: "AC-002" },
    { name: "Samsonite Laptop Bag",       price:   3299, stock: 45,  brand: "Samsonite",sku:"AC-003" },
    { name: "Fossil Leather Wallet",      price:   2499, stock: 60,  brand: "Fossil",  sku: "AC-004" },
    { name: "Boat Wireless Earbuds",      price:   1999, stock: 80,  brand: "Boat",    sku: "AC-005" }
  ],
  Home: [
    { name: "Dyson V11 Vacuum Cleaner",   price:  34900, stock: 6,   brand: "Dyson",   sku: "HM-001" },
    { name: "Philips Air Purifier",       price:  12999, stock: 14,  brand: "Philips", sku: "HM-002" },
    { name: "Wooden Bookshelf 5-Tier",    price:   7499, stock: 9,   brand: "Wakefit", sku: "HM-003" },
    { name: "Memory Foam Mattress",       price:  18999, stock: 5,   brand: "Sleepwell",sku:"HM-004" },
    { name: "LG 1.5T Split AC",           price:  38000, stock: 7,   brand: "LG",      sku: "HM-005" }
  ],
  Kitchen: [
    { name: "Instant Pot 6Qt",            price:   8999, stock: 20,  brand: "Instant Pot",sku:"KT-001"},
    { name: "Prestige Induction Cooktop", price:   3299, stock: 35,  brand: "Prestige",sku: "KT-002" },
    { name: "Bosch Hand Blender",         price:   2799, stock: 28,  brand: "Bosch",   sku: "KT-003" },
    { name: "Stainless Steel Cookware Set",price:  4499, stock: 16,  brand: "Hawkins", sku: "KT-004" },
    { name: "Morphy Richards OTG 60L",    price:   5999, stock: 11,  brand: "Morphy Richards",sku:"KT-005"}
  ],
  Fashion: [
    { name: "Levi's 511 Slim Fit Jeans",  price:   3999, stock: 55,  brand: "Levi's",  sku: "FA-001" },
    { name: "Allen Solly Formal Shirt",   price:   1799, stock: 70,  brand: "Allen Solly",sku:"FA-002"},
    { name: "Kurta Set (Women)",          price:   2499, stock: 40,  brand: "Biba",    sku: "FA-003" },
    { name: "Adidas Track Suit",          price:   4999, stock: 30,  brand: "Adidas",  sku: "FA-004" },
    { name: "Zara Floral Summer Dress",   price:   3499, stock: 22,  brand: "Zara",    sku: "FA-005" }
  ],
  Sports: [
    { name: "Yoga Mat + Block Set",       price:   1499, stock: 65,  brand: "Boldfit", sku: "SP-001" },
    { name: "Whey Protein 2kg",           price:   2999, stock: 50,  brand: "MuscleBlaze",sku:"SP-002"},
    { name: "Nivia Football Size 5",      price:   1299, stock: 38,  brand: "Nivia",   sku: "SP-003" },
    { name: "Cosco Badminton Racket Set", price:   1999, stock: 28,  brand: "Cosco",   sku: "SP-004" },
    { name: "Decathlon Cycling Helmet",   price:   2499, stock: 20,  brand: "Decathlon",sku:"SP-005" }
  ],
  Books: [
    { name: "The Alchemist",              price:    399, stock: 100, brand: "HarperCollins",sku:"BK-001"},
    { name: "Atomic Habits",              price:    499, stock: 90,  brand: "Avery",   sku: "BK-002" },
    { name: "Rich Dad Poor Dad",          price:    449, stock: 85,  brand: "Plata Publishing",sku:"BK-003"},
    { name: "Zero to One",               price:    549, stock: 60,  brand: "Crown Business",sku:"BK-004"},
    { name: "The Psychology of Money",    price:    399, stock: 75,  brand: "Harriman House",sku:"BK-005"}
  ]
};

// ─── SEED FUNCTION ───────────────────────────────────────────────────────────
const seedCategories = async () => {
  await connectDB();

  // ── Step 1: Check existing categories ──────────────────────────────────────
  const existingCats = await Category.countDocuments();
  if (existingCats >= 8) {
    console.log(`⚠️  Categories already seeded (${existingCats} found). Skipping category insert.`);
  } else {
    // Upsert categories (safe for re-runs)
    for (const cat of categoriesData) {
      await Category.findOneAndUpdate(
        { name: cat.name },
        { $setOnInsert: cat },
        { upsert: true, new: true }
      );
    }
    console.log(`✅ 8 categories seeded.`);
  }

  // ── Step 2: Fetch all category docs to get their _ids ──────────────────────
  const categories = await Category.find();
  const categoryMap = {};
  categories.forEach(c => { categoryMap[c.name] = c._id; });

  // ── Step 3: Check existing products ────────────────────────────────────────
  const existingProds = await Product.countDocuments();
  if (existingProds >= 40) {
    console.log(`⚠️  Products already seeded (${existingProds} found). Skipping product insert.`);

    // ── Migration: backfill categoryId on old products that are missing it ──
    const needsMigration = await Product.countDocuments({ categoryId: { $exists: false } });
    if (needsMigration > 0) {
      console.log(`🔄 Migrating ${needsMigration} products: backfilling categoryId from category string...`);
      for (const [catName, catId] of Object.entries(categoryMap)) {
        await Product.updateMany(
          { category: catName, categoryId: { $exists: false } },
          { $set: { categoryId: catId } }
        );
      }
      console.log(`✅ Migration complete.`);
    }
    process.exit();
  }

  // ── Step 4: Insert 5 products per category ─────────────────────────────────
  let insertedCount = 0;
  for (const [catName, products] of Object.entries(productsByCategory)) {
    const catId = categoryMap[catName];
    for (const p of products) {
      await Product.findOneAndUpdate(
        { sku: p.sku },
        { $setOnInsert: { ...p, categoryId: catId, category: catName } },
        { upsert: true, new: true }
      );
      insertedCount++;
    }
  }

  console.log(`✅ ${insertedCount} products seeded across 8 categories (5 each).`);
  console.log(`\n📊 Summary:`);
  for (const catName of Object.keys(productsByCategory)) {
    const count = await Product.countDocuments({ categoryId: categoryMap[catName] });
    console.log(`   ${catName.padEnd(15)} → ${count} products`);
  }

  process.exit();
};

seedCategories().catch(err => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
