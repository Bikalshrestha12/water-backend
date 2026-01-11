const express = require("express");
const {
  getNotifications,
  markAllRead,
} = require("../controllers/notificationController");

const router = express.Router();

router.get("/", getNotifications);
router.put("/read-all", markAllRead);

module.exports = router;
