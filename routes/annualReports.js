// const express = require("express");
// const router = express.Router();

// const {
//   getAll,
//   getOne,
//   createReport,
//   updateReport,
//   deleteReport,
//   incrementDownload,
// } = require("../controllers/annualReportController");
// const upload = require("../middleware/upload");
// const { protect, authorize } = require("../middleware/auth");

// // GET ALL
// router.get("/", getAll);

// // VIEW REPORT + increment view count
// router.get("/:id", getOne);

// // INCREMENT DOWNLOADS
// router.post(
//   "/:id/download",
//   protect,
//   authorize("admin"),
//   upload.single("image"),
//   upload.single("pdf"),
//   incrementDownload
// );

// // CREATE
// router.post(
//   "/",
//   protect,
//   authorize("admin"),
//   upload.single("image"),
//   upload.single("pdf"),
//   createReport
// );

// // UPDATE
// router.put(
//   "/:id",
//   protect,
//   authorize("admin"),
//   upload.single("image"),
//   upload.single("pdf"),
//   updateReport
// );

// // DELETE
// router.delete("/:id", protect, authorize("admin"), deleteReport);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
  getAll,
  getOne,
  createReport,
  updateReport,
  deleteReport,
  incrementDownload,
} = require("../controllers/annualReportController");

const upload = require("../middleware/upload");
const { protect, authorize } = require("../middleware/auth");

// GET ALL REPORTS
router.get("/", getAll);

// GET SINGLE REPORT
router.get("/:id", getOne);

// INCREMENT DOWNLOAD
router.post("/:id/download", protect, authorize("admin"), incrementDownload);

// CREATE REPORT (PDF upload)
router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("file"),
  createReport
);

// UPDATE REPORT (optional PDF replacement)
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("file"),
  updateReport
);

// DELETE REPORT
router.delete("/:id", protect, authorize("admin"), deleteReport);

module.exports = router;
