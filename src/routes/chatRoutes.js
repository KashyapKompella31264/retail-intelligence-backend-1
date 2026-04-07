// src/routes/chatRoutes.js
const express = require("express");
const router = express.Router();

const detectIntent = require("../utils/intent");
const service = require("../services/chatService");
const orderService = require("../services/orderService");
const catService = require("../services/categoryService");

// ✅ Session store (IMPORTANT)
const sessions = new Map();

const CATEGORY_SLUGS = [
  "electronics", "footwear", "accessories",
  "home", "kitchen", "fashion", "sports", "books"
];

// Extract category
function extractCategorySlug(msg) {
  const m = msg.toLowerCase();
  if (m.includes("cloth") || m.includes("fashion")) return "fashion";
  if (m.includes("home")) return "home";
  if (m.includes("shoe")) return "footwear";
  if (m.includes("accessory")) return "accessories";
  if (m.includes("sport")) return "sports";
  return CATEGORY_SLUGS.find(s => m.includes(s)) || null;
}

// Format order
function formatOrder(order) {
  let msg = `Order ${order.orderId}\n`;
  msg += `Product  : ${order.productName}\n`;
  msg += `Status   : ${order.deliveryStatus}\n`;
  msg += `ETA      : ${order.estimatedDaysToDeliver} days`;
  return msg;
}

// ── ROUTE ───────────────────────────────────────────────
router.post("/", async (req, res) => {
  const { message, sessionId = "default" } = req.body;

  const msg = message?.trim();
  if (!msg) {
    return res.json({ reply: "Please type something.", data: null });
  }

  // ✅ Get session
  const session = sessions.get(sessionId) || { waitingFor: null };

  let reply = "";
  let data = null;

  try {

    // 🔥 MULTI-TURN ORDER FLOW
    // 🔥 MULTI-TURN CATEGORY FLOW (ADD HERE)
if (session.waitingFor === "CATEGORY") {
  const products = await catService.getProductsByCategory(msg);

  if (!products || products.length === 0) {
    reply = "No products found in this category.";
  } else {
    reply = products.map(p => `${p.name} - ₹${p.price}`).join("\n");
  }

  sessions.delete(sessionId);
  return res.json({ reply });
}

    const intent = detectIntent(msg);
  console.log("MESSAGE:", msg);
  console.log("INTENT:", intent);
    switch (intent) {

      case "ASK_ORDER_ID":
        reply = "Please share your Order ID (e.g., ORD001)";
        sessions.set(sessionId, { waitingFor: "ORDER_ID" });
        break;

      case "ORDER_ID_INPUT": {
        const order = await orderService.getOrderById(msg);
        if (order) {
          reply = formatOrder(order);
          data = order;
        } else {
          reply = "Order not found.";
        }
        break;
      }

      case "PENDING_ORDERS": {
        const pending = await orderService.getPendingOrders();
        reply = pending.map(o => `${o.orderId} - ${o.productName}`).join("\n");
        break;
      }

      case "DELIVERED_ORDERS": {
        const delivered = await orderService.getDeliveredOrders();
        reply = `Delivered orders: ${delivered.length}`;
        break;
      }

      case "PAYMENT_ANALYSIS":
        data = await service.getPaymentAnalysis();
        reply = data.map(p => `${p.label}: ${p.value}`).join("\n");
        break;

      case "TOP_PRODUCTS":
        data = await service.getTopProducts();
        reply = data.map(p => `${p.label} (${p.value})`).join(", ");
        break;
      case "ORDER_SUMMARY": {
        const summary = await orderService.getDeliverySummary();
        const avgDays = await orderService.getAvgDeliveryDays();

        reply = summary.map(s => `${s._id}: ${s.count}`).join("\n");
        reply += `\nAvg delivery time: ${avgDays} days`;
        break;
      }
      case "CATEGORY_SUMMARY": {
        const categories = await catService.getAllCategories();

        reply = categories.map(c => `${c._id}: ${c.count}`).join("\n");
        break;
      }
      case "CATEGORY_INFO": {
        const category = extractCategorySlug(msg);

        if (!category) {
        reply = "Please specify category like electronics, fashion, sports.";
        break;
        }

        const products = await catService.getProductsByCategory(category);

        if (!products || products.length === 0) {
          reply = "No products found in this category.";
          break;
        }

        reply = products.map(p => `${p.name} - ₹${p.price}`).join("\n");
        break;
      }
      case "PRICE_FILTER": {
        const match = msg.match(/\d+/g);

        if (!match || match.length < 2) {
        reply = "Please specify price range like 1000 to 5000";
        break;
        }

        const min = parseInt(match[0]);
        const max = parseInt(match[1]);

        const products = await service.getProductsByPrice(min, max);

        if (!products || products.length === 0) {
          reply = "No products found in this price range.";
          break;
        }

        reply = products.map(p => `${p.name} - ₹${p.price}`).join("\n");
        break;
      }
      case "SALES_SUMMARY": {
        const dataRes = await service.getSalesSummary();

        if (!dataRes) {
          reply = "No sales data available.";
          break;
        }

        reply = `Total revenue ₹${dataRes.totalRevenue} from ${dataRes.totalOrders} orders.`;
        break;
      }
      case "BEST_DAY": {
        const result = await service.getBestDay();

        if (!result) {
        reply = "No sales data available.";
        break;
      }

      reply = `Highest sales were on ${result._id} with ₹${result.totalSales}`;
      break;
    }
    case "RESTOCK": {
      const items = await service.getRestock();

      if (!items || items.length === 0) {
        reply = "No products need restocking.";
        break;
      }

      reply = items.map(p => `${p.label} (${p.value} left)`).join("\n");
      break;
    }
    case "RECOMMEND_PRODUCTS":{
      reply = "Which category? (electronics, fashion, sports, books)";
      sessions.set(sessionId, { waitingFor: "CATEGORY" });
      break;
    }
      default:
        reply = "Ask about orders, products, or sales.";
    }

  } catch (err) {
    console.error(err);
    reply = "Something went wrong.";
  }
  

  res.json({ reply, data });
});

module.exports = router;