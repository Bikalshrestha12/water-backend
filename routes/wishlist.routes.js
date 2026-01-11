const express = require("express");
const { toggleWishlist } = require("../controllers/wishlist.controller");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.post("/:productId", protect, toggleWishlist);

module.exports = router;
