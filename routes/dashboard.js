const express = require("express");
const {
  getDashboardStats,
  getMonthlySales,
  getCategoryDistribution,
  getBestSelling,
} = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/stats", protect, authorize("admin"), getDashboardStats);
router.get("/monthly-sales", protect, authorize("admin"), getMonthlySales);
router.get(
  "/category-distribution",
  protect,
  authorize("admin"),
  getCategoryDistribution
);
router.get("/best-selling", protect, authorize("admin"), getBestSelling);

module.exports = router;
