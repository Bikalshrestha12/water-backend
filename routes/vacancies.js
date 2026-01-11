const express = require("express");
const {
  getPublicVacancies,
  getAdminVacancies,
  getVacancyById,
  createVacancy,
  updateVacancy,
  deleteVacancy,
} = require("../controllers/vacancy.controller");

const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Public
router.get("/", getPublicVacancies);
router.get("/:id", getVacancyById);

// Admin
router.get("/admin/all", protect, authorize("admin"), getAdminVacancies);
router.post("/", protect, authorize("admin"), createVacancy);
router.put("/:id", protect, authorize("admin"), updateVacancy);
router.delete("/:id", protect, authorize("admin"), deleteVacancy);

module.exports = router;
