require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// POST /api/orders — save a completed order
app.post("/api/orders", async (req, res) => {
  const o = req.body;
  if (!o.invoiceNumber || !o.customerEmail) {
    return res.status(400).json({ error: "Missing required order fields" });
  }
  try {
    await db.query(
      `INSERT INTO orders
        (invoice_number,date,customer_name,customer_email,institution,phone,address,payment_method,items,subtotal,shipping,total)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [o.invoiceNumber, o.date, o.customerName, o.customerEmail,
       o.institution || null, o.phone || null,
       JSON.stringify(o.address), o.paymentMethod,
       JSON.stringify(o.items), o.subtotal, o.shipping || "0.00", o.total]
    );
    res.json({ success: true, invoiceNumber: o.invoiceNumber });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:invoiceNumber — look up an order for tracking
app.get("/api/orders/:invoiceNumber", async (req, res) => {
  try {
    const { rows } = await db.query(
      "SELECT * FROM orders WHERE invoice_number = $1",
      [req.params.invoiceNumber]
    );
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/contact — save a contact form submission
app.post("/api/contact", async (req, res) => {
  const { name, email, topic, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    await db.query(
      "INSERT INTO contacts (name,email,topic,message) VALUES ($1,$2,$3,$4)",
      [name, email, topic || "General Question", message]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fallback: serve index.html for any unmatched route
app.get("*", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(PORT, () => {
  console.log(`Peptide Science Co. running on http://localhost:${PORT}`);
});
