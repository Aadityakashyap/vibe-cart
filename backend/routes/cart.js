const express = require("express");
const {
  getAllCartItems,
  addCartItems,
  deleteCartItems,
  updateCartItems,
} = require("../controllers/cartControllers");
const router = express.Router();

router.get("/", getAllCartItems);
router.post("/", addCartItems);
router.delete("/:id", deleteCartItems);
router.patch("/:id", updateCartItems);

module.exports = router;
