const express = require("express");
const { getAbout, updateAbout } = require("../controllers/aboutController");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/", getAbout);
router.put(
  "/",
  protect,
  authorize("admin"),
  upload.array("images", 5),
  updateAbout
);

module.exports = router;
