const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  getGallery,
  createGallery,
  updateGallery,
  deleteGallery,
} = require("../controllers/galleryController");

const router = express.Router();

// Public routes
router.get("/", getGallery);

// Admin routes
router.post("/", protect, authorize("admin"), createGallery);
router.put("/:id", protect, authorize("admin"), updateGallery);
router.delete("/:id", protect, authorize("admin"), deleteGallery);

module.exports = router;
