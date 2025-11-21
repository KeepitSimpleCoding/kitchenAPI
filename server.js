// 1) Load Express (web server toolkit for Node)
const express = require("express");

// 2) Create an Express app instance (your server)
const app = express();

// 3) Let Express read JSON request bodies (needed for POST /chat)
app.use(express.json());

// 4) Fake "database": our menu


const menu = {
  breakfast: ["eggs", "bacon"],
  lunch: ["burger", "pizza", "salad"],
  sides: ["fries", "chips", "coleslaw"],
  drinks: ["soda", "coffee"],
  desserts: ["ice cream"]
};

// ---------- A) BASIC GET ROUTES ----------

// 5) GET "/" — simple homepage so / doesn’t 404
app.get("/", function(req, res) {
  res.send("Welcome to the Kitchen API Project! Try /order/pizza 🍕  or POST /chat");
});

// 6) GET "/order/:item" — dynamic route that serves a specific menu item
app.get("/order/:item", function(req, res) {
  const item = (req.params.item || "").toLowerCase();

  if (menu[item]) {
    res.send("Here’s your order: " + menu[item]);
  } else {
    res.status(404).send("Sorry, that item isn’t on the menu.");
  }
});

// 7) GET "/menu" — return the full menu as JSON (nice for testing)
app.get("/menu", function(req, res) {
    res.json({
    breakfast: menu.breakfast,
    lunch: menu.lunch
  });
});

app.get("/full-menu", function(req, res) {
  res.json(menu); // send the whole menu object
});



// adding additional routes manually for practice //

app.get("/sides", function (req, res) {
  res.json({ sides: menu.sides });
});


// ---------- B) SIMPLE CHATBOT ----------

// 8) POST "/chat" — send { "message": "..." } and get a reply
app.post("/chat", function(req, res) {
  // 8a) Safely read the user's message as lowercase text
  const msg = (req.body && req.body.message ? String(req.body.message) : "")
    .toLowerCase()
    .trim();

  // 8b) Guard: if no message, tell caller how to use the endpoint
  if (!msg) {
    return res.status(400).json({
      ok: false,
      reply: 'Please send JSON like: { "message": "order pizza" }'
    });
  }

  // 8c) Very small "intent" logic using if/else + string checks
  if (msg.includes("hello") || msg.includes("hi")) {
    return res.json({
      ok: true,
      reply: "Hi! I’m your Kitchen bot. You can say 'menu' or 'order pizza'."
    });
  }

  if (msg.includes("menu")) {
    // list keys of our menu object
    const items = Object.keys(menu).join(", ");
    return res.json({
      ok: true,
      reply: "Our menu: " + items + ". Try 'order burger'."
    });
  }

  if (msg.startsWith("order ")) {
    // pull the item after the word "order"
    const item = msg.replace("order", "").trim(); // e.g., "pizza"
    if (menu[item]) {
      return res.json({
        ok: true,
        reply: "Order received: " + menu[item]
      });
    } else {
      return res.json({
        ok: true,
        reply: "Sorry, that item isn’t on the menu."
      });
    }
  }

  // 8d) Fallback if we didn’t recognize the message
  return res.json({
    ok: true,
    reply: "I didn’t catch that. Try 'menu' or 'order pizza'."
  });
});

// ---------- C) START THE SERVER ----------

// 9) Listen on port 5000
app.listen(5000, function() {
  console.log("🍽️ Kitchen is open on http://localhost:5000");
});
