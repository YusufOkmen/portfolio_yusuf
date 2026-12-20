// Real results from the e-commerce project's Power BI report (Olist data, after cleaning).
// Revenue is in Brazilian reais (BRL).

export const sql = {
  revenue: `SELECT category_name,
       SUM(price) AS revenue
FROM   order_items
JOIN   products USING (product_id)
GROUP  BY category_name
ORDER  BY revenue DESC
LIMIT  6;`,
  orders: `SELECT order_status,
       COUNT(*) AS orders
FROM   orders
GROUP  BY order_status
ORDER  BY orders DESC
LIMIT  6;`,
  audit: `SELECT discrepancy_type,
       COUNT(*) AS records
FROM   audit_payment_discrepancies
GROUP  BY discrepancy_type;`,
};

export const rows = {
  revenue: [
    ["health_beauty", 1258681],
    ["watches_gifts", 1205006],
    ["bed_bath_table", 1036989],
    ["sports_leisure", 988049],
    ["computers_accessories", 911954],
    ["furniture_decor", 729763],
  ] as [string, number][],
  orders: [
    ["delivered", 96478],
    ["shipped", 1107],
    ["canceled", 625],
    ["unavailable", 609],
    ["invoiced", 314],
    ["processing", 301],
  ] as [string, number][],
  audit: [
    ["ORPHAN_PAYMENT_NO_ORDER", 100],
    ["VALUE_MISMATCH", 9],
  ] as [string, number][],
};

export const images = {
  executive: { src: "/projects/ecommerce-executive.webp", width: 1338, height: 724, bg: "#f7f7f7" },
  operations: { src: "/projects/ecommerce-operations.webp", width: 1352, height: 724, bg: "#f7f7f7" },
  audit: { src: "/projects/ecommerce-audit.webp", width: 1312, height: 750, bg: "#f7f7f7" },
  model: { src: "/projects/ecommerce-model.webp", width: 1104, height: 417, bg: "#333333" },
  dodo: { src: "/projects/dodo.webp", width: 1440, height: 900 },
  circulife: { src: "/projects/circulife.webp", width: 1600, height: 901 },
};

export const links = {
  ecommerce: "https://github.com/YusufOkmen/E-Commerce_Data_Analytics",
  dodo: "https://github.com/YbskCode/Do-Do",
  circulife: "https://github.com/YusufOkmen/EUCop31_2026",
};
