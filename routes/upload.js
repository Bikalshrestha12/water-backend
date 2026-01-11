// const express = require("express");
// const upload = require("../middleware/upload");
// const router = express.Router();
// const fs = require("fs");
// const path = require("path");

// const finalDir = path.join(process.cwd(), "uploads");

// // Ensure final upload directory exists
// if (!fs.existsSync(finalDir)) {
//   fs.mkdirSync(finalDir, { recursive: true });
// }

// router.post("/", upload.single("image"), (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({
//       success: false,
//       message: "No file uploaded",
//     });
//   }

//   const tempPath = req.file.path; // uploaded into /uploads/temp
//   const finalPath = path.join(finalDir, req.file.filename); // move to /uploads

//   // Move file from temp to final directory
//   fs.rename(tempPath, finalPath, (err) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "File upload failed",
//       });
//     }

//     res.json({
//       success: true,
//       message: "File uploaded successfully",
//       path: `/api/uploads/${req.file.filename}`,
//     });
//   });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  uploadSingleFile,
  uploadMultipleFiles,
} = require("../controllers/uploadController");

router.post("/single", upload.single("file"), uploadSingleFile);
router.post("/multiple", upload.array("files", 10), uploadMultipleFiles);

module.exports = router;
