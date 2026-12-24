const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the Thrives storefront (a single-page site in index.html)
app.use(express.static(__dirname, { index: "index.html", dotfiles: "deny" }));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Thrives running on http://localhost:${PORT}`);
});
