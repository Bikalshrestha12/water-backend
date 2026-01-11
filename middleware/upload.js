// const multer = require("multer");
// const path = require("path");
// const cloudinary = require("cloudinary").v2;
// const { CloudinaryStorage } = require("multer-storage-cloudinary");

// // Cloudinary storage configuration
// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: "everest_mineral_water",
//     format: async (req, file) => {
//       const ext = path.extname(file.originalname).toLowerCase();
//       if ([".png", ".jpg", ".jpeg", ".gif"].includes(ext)) {
//         return "png";
//       }
//       if ([".pdf"].includes(ext)) {
//         return "pdf";
//       }
//       return "png";
//     },
//     public_id: (req, file) => {
//       return `${Date.now()}-${file.originalname.split(".")[0]}`;
//     },
//   },
// });

// const fileFilter = (req, file, cb) => {
//   // Check file type
//   if (
//     file.mimetype.startsWith("image/") ||
//     file.mimetype === "application/pdf"
//   ) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only image files and PDFs are allowed!"), false);
//   }
// };

// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5MB limit
//   },
// });

// module.exports = upload;

// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // Create a temp directory if it doesn't exist
// const tempDir = path.join(process.cwd(), "uploads", "temp");
// if (!fs.existsSync(tempDir)) {
//   fs.mkdirSync(tempDir, { recursive: true });
// }

// // Configure Multer storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, tempDir);
//   },
//   filename: (req, file, cb) => {
//     // Remove unsafe characters from filename
//     const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
//     const uniqueName = `${Date.now()}-${safeName}`;
//     cb(null, uniqueName);
//   },
// });

// // Allowed file types
// const allowedMimeTypes = [
//   "image/jpeg",
//   "image/jpg",
//   "image/png",
//   "image/gif",
//   "image/webp",
//   "application/pdf",
// ];

// const allowedExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".pdf"];

// // File filter to validate uploads
// const fileFilter = (req, file, cb) => {
//   const ext = path.extname(file.originalname).toLowerCase();
//   const isMimeValid = allowedMimeTypes.includes(file.mimetype);
//   const isExtValid = allowedExtensions.includes(ext);

//   if (isMimeValid && isExtValid) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only image and PDF files are allowed."), false);
//   }
// };

// // Final Multer configuration
// const upload = multer({
//   storage: storage,
//   limits: {
//     fileSize: 10 * 1024 * 1024, // 10MB max
//   },
//   fileFilter,
// });

// module.exports = upload;

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create temp directory if not exists
const tempDir = path.join(process.cwd(), "uploads", "temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, tempDir);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const uniqueName = `${Date.now()}-${safeName}`;
    cb(null, uniqueName);
  },
});

// Allowed file types
const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "application/pdf",
];

const allowedExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".pdf"];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (
    allowedMimeTypes.includes(file.mimetype) &&
    allowedExtensions.includes(ext)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only images and PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  // limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  // fileFilter,
});

module.exports = upload;
