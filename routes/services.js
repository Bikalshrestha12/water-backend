const express = require("express");
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// Public
router.get("/", getServices);
router.get("/:id", getService);

// Admin
router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("image"),
  createService
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("image"),
  updateService
);

router.delete("/:id", protect, authorize("admin"), deleteService);

module.exports = router;
