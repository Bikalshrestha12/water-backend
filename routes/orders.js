const express = require("express");
const {
  createOrder,
  getMyOrders,
  getOrder,
  getOrders,
  updateOrder,
} = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/:id", protect, getOrder);
router.get("/", protect, authorize("admin"), getOrders);
router.put("/:id", protect, authorize("admin"), updateOrder);

module.exports = router;
