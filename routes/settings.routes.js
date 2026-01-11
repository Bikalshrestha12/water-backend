const express = require("express");
const {
  getSettings,
  updateSettings,
  importSettings,
} = require("../controllers/settingsController");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// GET all settings
router.get("/", getSettings);

// UPDATE settings with optional logo upload
router.put(
  "/",
  protect,
  authorize("admin"),
  upload.single("logo"),
  updateSettings
);

// IMPORT settings JSON
router.post("/import", protect, authorize("admin"), importSettings);

module.exports = router;
