const express = require("express");
const { placeOrder } = require("../controllers/checkoutControllers");
const router = express.Router();

router.post("/", placeOrder);

module.exports = router;
