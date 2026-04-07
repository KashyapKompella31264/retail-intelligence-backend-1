// server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/chat",       require("./src/routes/chatRoutes"));
app.use("/api/orders",     require("./src/routes/orderRoutes"));
app.use("/api/categories", require("./src/routes/categoryRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});