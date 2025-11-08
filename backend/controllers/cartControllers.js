const Product = require("../models/Product");
const CartItem = require("../models/CartItem");

const computeTotal = (items) => {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
};

const getAllCartItems = async (req, res) => {
  try {
    const userId = req.userId;
    const items = await CartItem.find({ userId })
      .select("-_id productId name price qty")
      .lean();
    const total = computeTotal(items);
    res.json({ items, total });
  } catch (err) {
    console.error("Cart get error:", err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
};

const addCartItems = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId, qty = 1 } = req.body;

    if (!productId)
      return res.status(400).json({ error: "productId required" });
    if (qty <= 0) return res.status(400).json({ error: "qty must be >= 1" });

    const product = await Product.findOne({ id: productId }).lean();
    if (!product) return res.status(404).json({ error: "Product not found" });

    const existing = await CartItem.findOne({ userId, productId });
    if (existing) {
      existing.qty += qty;
      await existing.save();
    } else {
      await CartItem.create({
        userId,
        productId,
        name: product.name,
        price: product.price,
        qty,
      });
    }

    const items = await CartItem.find({ userId })
      .select("-_id productId name price qty")
      .lean();
    res.status(201).json({ items, total: computeTotal(items) });
  } catch (err) {
    console.error("Cart post error:", err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
};

const deleteCartItems = async (req, res) => {
  try {
    const userId = req.userId;
    const productId = req.params.id;
    const deleted = await CartItem.findOneAndDelete({ userId, productId });
    if (!deleted) return res.status(404).json({ error: "Item not in cart" });

    const items = await CartItem.find({ userId })
      .select("-_id productId name price qty")
      .lean();
    res.json({ items, total: computeTotal(items) });
  } catch (err) {
    console.error("Cart delete error:", err);
    res.status(500).json({ error: "Failed to remove item" });
  }
};

const updateCartItems = async (req, res) => {
  try {
    const userId = req.userId;
    const productId = req.params.id;
    const { qty } = req.body;

    console.log(userId, productId, qty);

    if (!Number.isInteger(qty) || qty <= 0) {
      return res.status(400).json({ error: "qty must be integer >= 1" });
    }

    const item = await CartItem.findOne({ userId, productId });
    if (!item) return res.status(404).json({ error: "Item not in cart" });

    item.qty = qty;
    await item.save();

    const items = await CartItem.find({ userId })
      .select("-_id productId name price qty")
      .lean();
    res.json({ items, total: computeTotal(items) });
  } catch (err) {
    console.error("Cart patch error:", err);
    res.status(500).json({ error: "Failed to update item" });
  }
};

module.exports = {
  getAllCartItems,
  addCartItems,
  deleteCartItems,
  updateCartItems,
};
