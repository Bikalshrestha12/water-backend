const express = require("express");
const {
  getMembers,
  getMember,
  createMember,
  updateMember,
  deleteMember,
} = require("../controllers/memberController");

const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/", getMembers);
router.get("/:id", getMember);

router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("image"),
  createMember
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("image"),
  updateMember
);

router.delete("/:id", protect, authorize("admin"), deleteMember);

module.exports = router;
