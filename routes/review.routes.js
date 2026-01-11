const express = require("express");
const {
  getReviewsByProduct,
  createReview,
} = require("../controllers/review.controller");

const router = express.Router();

router.get("/:productId", getReviewsByProduct);
router.post("/:productId", createReview);

module.exports = router;
