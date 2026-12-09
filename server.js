require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// POST /api/orders — save a completed order
app.post("/api/orders", async (req, res) => {
  const order = req.body;
  if (!order.invoiceNumber || !order.customerEmail) {
    return res.status(400).json({ error: "Missing required order fields" });
  }
  const { error } = await supabase.from("orders").insert({
    invoice_number: order.invoiceNumber,
    customer_name: order.customerName,
    customer_email: order.customerEmail,
    institution: order.institution || null,
    phone: order.phone || null,
    address: order.address,
    payment_method: order.paymentMethod,
    items: order.items,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    date: order.date,
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true, invoiceNumber: order.invoiceNumber });
});

// GET /api/orders/:invoiceNumber — look up an order for tracking
app.get("/api/orders/:invoiceNumber", async (req, res) => {
  const { invoiceNumber } = req.params;
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("invoice_number", invoiceNumber)
    .single();
  if (error || !data) return res.status(404).json({ error: "Order not found" });
  res.json(data);
});

// POST /api/contact — save a contact form submission
app.post("/api/contact", async (req, res) => {
  const { name, email, topic, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const { error } = await supabase.from("contacts").insert({
    name,
    email,
    topic: topic || "General Question",
    message,
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

// Fallback: serve index.html for any unmatched route
app.get("*", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`Peptide Science Co. running on http://localhost:${PORT}`);
});
