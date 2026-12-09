require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// POST /api/orders — save a completed order
app.post("/api/orders", async (req, res) => {
  const o = req.body;
  if (!o.invoiceNumber || !o.customerEmail) {
    return res.status(400).json({ error: "Missing required order fields" });
  }
  const { error } = await sb.from("orders").insert({
    invoice_number: o.invoiceNumber,
    date: o.date,
    customer_name: o.customerName,
    customer_email: o.customerEmail,
    institution: o.institution || null,
    phone: o.phone || null,
    address: o.address,
    payment_method: o.paymentMethod,
    items: o.items,
    subtotal: o.subtotal,
    shipping: o.shipping || "0.00",
    total: o.total,
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true, invoiceNumber: o.invoiceNumber });
});

// GET /api/orders/:invoiceNumber — look up an order for tracking
app.get("/api/orders/:invoiceNumber", async (req, res) => {
  const { data, error } = await sb
    .from("orders")
    .select("*")
    .eq("invoice_number", req.params.invoiceNumber)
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
  const { error } = await sb.from("contacts").insert({
    name, email, topic: topic || "General Question", message,
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json({ success: true });
});

app.get("*", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`Peptide Science Co. running on http://localhost:${PORT}`);
});
