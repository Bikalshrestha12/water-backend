const path = require("path");
const fs = require("fs");

const baseUploadDir = path.join(process.cwd(), "uploads");

const ensureDirExists = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const getFileFolderByType = (ext) => {
  const imageExts = [".png", ".jpg", ".jpeg", ".gif", ".bmp", ".webp"];
  const pdfExt = ".pdf";

  if (imageExts.includes(ext.toLowerCase())) return "images";
  if (ext.toLowerCase() === pdfExt) return "pdfs";
  return "others";
};

const moveFile = (tempPath, finalName) => {
  const ext = path.extname(finalName);
  const folder = getFileFolderByType(ext);
  const targetDir = path.join(baseUploadDir, folder);

  ensureDirExists(targetDir);

  const targetPath = path.join(targetDir, finalName);

  try {
    fs.renameSync(tempPath, targetPath);
  } catch (err) {
    console.error("Error moving file:", err);
    throw new Error("Failed to move uploaded file");
  }

  return `/${folder}/${finalName}`;
};

exports.uploadSingleFile = (req, res) => {
  console.log("Uploaded file:", req.file); // debug
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const finalUrl = moveFile(req.file.path, req.file.filename);

  res.status(200).json({
    message: "File uploaded successfully",
    fileName: req.file.filename,
    fileUrl: `${req.protocol}://${req.get("host")}/api/uploads/images/${
      req.file.filename
    }`,
  });
};

exports.uploadMultipleFiles = (req, res) => {
  console.log("req.files:", req.files); // debug
  if (!req.files || req.files.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "No files uploaded" });
  }

  const files = req.files.map((f) => {
    const finalUrl = moveFile(f.path, f.filename);
    return {
      fileName: f.filename,
      fileUrl: `${req.protocol}://${req.get("host")}/api/uploads${finalUrl}`,
    };
  });

  res.status(200).json({
    success: true,
    message: `${files.length} files uploaded successfully`,
    files,
  });
};
