const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const PAGE = path.join(__dirname, "index.html");

// Thrives is a single-page site: every route returns index.html,
// so no other file in this folder is ever served.
app.get("*", (req, res) => res.sendFile(PAGE));

app.listen(PORT, () => {
  console.log(`Thrives running on http://localhost:${PORT}`);
});
