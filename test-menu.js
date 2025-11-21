const express = require("express");
const app = express();

const menu = {
  burger: "🍔 Classic beef burger with cheese",
  pizza:  "🍕 Margherita pizza with fresh basil",
  salad:  "🥗 Caesar salad with grilled chicken",
};

app.get("/", (req, res) => {
  console.log("GET /");
  res.send("Home. Try /menu");
});

app.get("/menu", (req, res) => {
  console.log("GET /menu");
  res.json({ ok: true, menu });
});

app.listen(5000, () => {
  console.log("TEST MENU SERVER listening on http://localhost:5000");
});