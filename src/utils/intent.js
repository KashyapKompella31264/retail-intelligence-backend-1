// src/utils/intent.js

function detectIntent(message) {
  const msg = message.toLowerCase().trim();

  // ── 0. ORDER ID INPUT (user replied with an Order ID like ORD001) ──────────
  if (/^ord\d+$/i.test(msg)) return "ORDER_ID_INPUT";

  // ── ORDER SUMMARY ─────────────────────────
if (
  msg.includes("order summary") ||
  msg.includes("delivery overview") ||
  msg.includes("shipment status") ||
  msg.includes("delivery status overall")
) return "ORDER_SUMMARY";

// ── ALL CATEGORIES ───────────────────────
if (
  msg.includes("all category") ||
  msg.includes("all categories") ||
  msg.includes("category list") ||
  msg.includes("show categories")
) return "CATEGORY_SUMMARY";

// ── CATEGORY QUERY (STRONGER) ────────────
if (
  msg.includes("electronics") ||
  msg.includes("fashion") ||
  msg.includes("sports") ||
  msg.includes("books") ||
  msg.includes("show me")
) return "CATEGORY_INFO";

// ── PRICE FILTER ─────────────────────────
if (
  msg.includes("price") ||
  msg.includes("range") ||
  msg.includes("between")
) return "PRICE_FILTER";


  // 🔥 STRONG MATCH FOR TRACKING
if (
  msg.includes("track") ||
  msg.includes("where is") ||
  msg.includes("delivery") ||
  msg.includes("order status")
) return "ASK_ORDER_ID";
  // ── 1. SALES TREND ─────────────────────────────────────────────────────────
  if (
    msg.includes("trend") ||
    msg.includes("graph") ||
    msg.includes("over time") ||
    msg.includes("sales over") ||
    msg.includes("monthly")
  ) return "SALES_TREND";

  // ── 2. BEST DAY (before TOP_PRODUCTS — both share "best") ──────────────────
  if (
    msg.includes("best day") ||
    msg.includes("highest day") ||
    msg.includes("highest sales") ||
    msg.includes("most sales day") ||
    msg.includes("which day had") ||
    msg.includes("peak day")
  ) return "BEST_DAY";

  // ── 3. TOP PRODUCTS ────────────────────────────────────────────────────────
  if (
    msg.includes("top product") ||
    msg.includes("best product") ||
    msg.includes("best selling") ||
    msg.includes("most selling") ||
    msg.includes("top selling") ||
    msg.includes("most popular") ||
    msg.includes("highest selling") ||
    msg.includes("performing product")
  ) return "TOP_PRODUCTS";

  // ── 4. RESTOCK / INVENTORY ─────────────────────────────────────────────────
  if (
    msg.includes("restock") ||
    msg.includes("low stock") ||
    msg.includes("out of stock") ||
    msg.includes("inventory") ||
    msg.includes("stock level") ||
    msg.includes("running low") ||
    msg.includes("stock status")
  ) return "RESTOCK";

  // ── 5. PAYMENT ANALYSIS ────────────────────────────────────────────────────
  if (
    msg.includes("payment method") ||
    msg.includes("payment mode") ||
    msg.includes("how do customers pay") ||
    msg.includes("upi") ||
    msg.includes("cash payment") ||
    msg.includes("card payment") ||
    msg.includes("payment analysis") ||
    msg.includes("payment breakdown")
  ) return "PAYMENT_ANALYSIS";

  // ── 6. PRODUCT RECOMMENDATION ──────────────────────────────────────────────
  if (
    msg.includes("recommend") ||
    msg.includes("suggest") ||
    msg.includes("what should i promote") ||
    msg.includes("what to sell") ||
    msg.includes("which product") ||
    msg.includes("best to sell") ||
    msg.includes("what can i") ||
    msg.includes("show me product")
  ) return "RECOMMEND_PRODUCTS";

  // ── 7. TRACK / LOOKUP A SPECIFIC ORDER (ask for ID) ───────────────────────
  if (
  msg.includes("track my order") ||
  msg.includes("track my delivery") ||
  msg.includes("track order") ||
  msg.includes("track delivery") ||
  msg.includes("where is my order") ||
  msg.includes("where is my delivery") ||
  msg.includes("order status") ||
  msg.includes("check my order") ||
  msg.includes("find my order") ||
  msg.includes("lookup order") ||
  msg.includes("my order") ||
  msg.includes("delivery status")
) return "ASK_ORDER_ID";
  // ── 8. PENDING / NOT DELIVERED ORDERS ─────────────────────────────────────
  if (
    msg.includes("pending order") ||
    msg.includes("not delivered") ||
    msg.includes("undelivered") ||
    msg.includes("awaiting delivery") ||
    msg.includes("yet to deliver")
  ) return "PENDING_ORDERS";

  // ── 9. DELIVERED ORDERS ────────────────────────────────────────────────────
  if (
    msg.includes("delivered order") ||
    msg.includes("completed order") ||
    msg.includes("order delivered") ||
    msg.includes("successfully delivered")
  ) return "DELIVERED_ORDERS";

  

  // ── 11. CATEGORY SUMMARY (all categories) ─────────────────────────────────
  if (
    msg.includes("all categor") ||
    msg.includes("category summary") ||
    msg.includes("categories overview") ||
    msg.includes("product categories") ||
    msg.includes("show categories") ||
    msg.includes("list categories")
  ) return "CATEGORY_SUMMARY";

  // ── 12. SPECIFIC CATEGORY INFO / BROWSE ───────────────────────────────────
  if (
    msg.includes("electronics") ||
    msg.includes("footwear") ||
    msg.includes("accessories") ||
    msg.includes("home appliance") ||
    msg.includes("kitchen") ||
    msg.includes("fashion") ||
    msg.includes("clothing") ||
    msg.includes("sports") ||
    msg.includes("fitness") ||
    msg.includes("books") ||
    msg.includes("show me") ||
    msg.includes("browse") ||
    msg.includes("what's in") ||
    msg.includes("products in") ||
    msg.includes("items in") ||
    msg.includes("in category")
  ) return "CATEGORY_INFO";

  // ── 13. SALES SUMMARY ─────────────────────────────────────────────────────
  if (
    msg.includes("sales") ||
    msg.includes("revenue") ||
    msg.includes("earn") ||
    msg.includes("total income") ||
    msg.includes("how much") ||
    msg.includes("profit") ||
    msg.includes("income")
  ) return "SALES_SUMMARY";
  // ── 10. GENERIC ORDER / DELIVERY ───────────────────────────────────────────
  if (
    msg.includes("order") ||
    msg.includes("delivery") ||
    msg.includes("shipment") ||
    msg.includes("dispatch")
  ) return "ORDER_STATUS";
  return "UNKNOWN";
}

module.exports = detectIntent;