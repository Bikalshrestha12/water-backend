// import express from "express";
// import {
//   submitApplication,
//   upload,
// } from "../controllers/application.Controller.js";
// import { protect } from "../middlewares/authMiddleware.js";

// const router = express.Router();

// router.post("/", protect, upload.single("resume"), submitApplication);

// export default router;

const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const {
  createApplication,
  getMyApplications,
  getAllApplications,
  handleStatusUpdate,
} = require("../controllers/application.Controller");
const upload = require("../middleware/upload");

// console.log("protect =", typeof protect);
// console.log("admin =", typeof admin);
// console.log("createApplication =", typeof createApplication);
// console.log("getMyApplications =", typeof getMyApplications);
// console.log("getAllApplications =", typeof getAllApplications);
// console.log("updateApplicationStatus =", typeof updateApplicationStatus);

// Apply for a job
router.post("/", protect, upload.single("resume"), createApplication);

// Get my applications (no :id needed)
router.get("/me", protect, getMyApplications);

// Admin: get all applications
router.get("/all", protect, getAllApplications);

// Admin: update status
router.put("/:id", protect, authorize, handleStatusUpdate);

module.exports = router;
