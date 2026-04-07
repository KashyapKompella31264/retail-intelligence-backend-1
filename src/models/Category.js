// src/models/Category.js
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      enum: ["Electronics", "Footwear", "Accessories", "Home", "Kitchen", "Fashion", "Sports", "Books"]
    },
    description: {
      type: String,
      trim: true
    },
    // unique: true already creates an index — no extra index() call needed
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true
    }
  },
  { timestamps: true }
);

// Auto-generate slug before .save()
categorySchema.pre("save", function (next) {
  if (this.name && !this.slug) {
    this.slug = this.name.toLowerCase().replace(/\s+/g, "-");
  }
  next();
});

module.exports = mongoose.model("Category", categorySchema);
