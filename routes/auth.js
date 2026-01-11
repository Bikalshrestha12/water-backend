const express = require("express");
const {
  register,
  login,
  getMe,
  changePassword,
  forgotPassword,
  resetPassword,
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/forgotpassword", forgotPassword);
router.put("/resetpassword/:resettoken", resetPassword);
router.post("/changepassword", protect, changePassword);

router.get("/", protect, getUsers);
router.post("/", protect, createUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

module.exports = router;
