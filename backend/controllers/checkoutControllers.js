const CartItem = require("../models/CartItem");

const placeOrder = async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;

    if (!Array.isArray(cartItems) || !name || !email) {
      return res
        .status(400)
        .json({ error: "Missing cartItems, name, or email" });
    }

    const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const receipt = {
      total,
      timestamp: new Date().toISOString(),
      customer: { name, email },
      items: cartItems,
    };

    // Clear server cart for mock checkout
    const userId = req.userId;
    await CartItem.deleteMany({ userId });

    res.status(201).json(receipt);
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Checkout failed" });
  }
};

module.exports = { placeOrder };
