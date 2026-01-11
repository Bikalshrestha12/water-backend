const AnnualReport = require("../models/AnnualReport");
const APIFeatures = require("../utils/apiFeatures");
const fs = require("fs");
const path = require("path");

/* ------------------------------------------------------------
  GET ALL REPORTS
------------------------------------------------------------- */
exports.getAll = async (req, res) => {
  try {
    const features = new APIFeatures(AnnualReport.find(), req.query)
      .search()
      .filter()
      .sort()
      .paginate()
      .limitFields();

    // const reports = await AnnualReport.find().sort({ year: -1 });
    const reports = await features.query;
    res.json({ success: true, data: reports });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ------------------------------------------------------------
  GET SINGLE REPORT + INCREMENT VIEW COUNT
------------------------------------------------------------- */
exports.getOne = async (req, res) => {
  try {
    const report = await AnnualReport.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },
      { new: true }
    );

    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "Report not found" });
    }

    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ------------------------------------------------------------
  CREATE REPORT
------------------------------------------------------------- */
// exports.createReport = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res
//         .status(400)
//         .json({ success: false, message: "PDF file is required" });
//     }

//     const { title, year } = req.body;
//     if (!title || !year) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Title and year are required" });
//     }

//     const pdfUrl = `/uploads/${req.file.filename}`;

//     const report = await AnnualReport.create({
//       title,
//       year,
//       pdfUrl,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Report created successfully",
//       data: report,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
exports.createReport = async (req, res) => {
  try {
    // console.log("Inside createReport", req.file, req.body);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file is required",
      });
    }

    // Parse `data` safely
    const data = req.body.data ? JSON.parse(req.body.data) : {};

    // Ensure pdfs directory exists
    const pdfsDir = path.join(process.cwd(), "uploads", "pdfs");
    if (!fs.existsSync(pdfsDir)) fs.mkdirSync(pdfsDir, { recursive: true });

    // Move file from temp → pdfs
    const tempPath = req.file.path;
    const destPath = path.join(pdfsDir, req.file.filename);
    fs.renameSync(tempPath, destPath);

    // Set PDF URL for database
    data.pdfUrl = `/api/uploads/pdfs/${req.file.filename}`;

    const report = await AnnualReport.create(data);

    res.status(201).json({
      success: true,
      message: "AnnualReport created successfully",
      data: report,
    });
  } catch (error) {
    console.error("Error creating report:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ------------------------------------------------------------
  UPDATE REPORT
------------------------------------------------------------- */
// exports.updateReport = async (req, res) => {
//   try {
//     const updateData = { ...req.body };

//     const report = await AnnualReport.findById(req.params.id);
//     if (!report) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Report not found" });
//     }

//     // Replace PDF if uploaded
//     if (req.file) {
//       const oldPdf = report.pdfUrl
//         ? path.join(process.cwd(), report.pdfUrl)
//         : null;
//       updateData.pdfUrl = `/uploads/${req.file.filename}`;

//       // Delete old PDF
//       if (oldPdf && fs.existsSync(oldPdf)) {
//         fs.unlinkSync(oldPdf);
//       }
//     }

//     Object.assign(report, updateData);
//     await report.save();

//     res.json({ success: true, data: report });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// controllers/annualReportController.js
exports.updateReport = async (req, res) => {
  try {
    let report = await AnnualReport.findById(req.params.id);

    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "AnnualReport not found" });
    }

    // Parse data from body (if sent as JSON string)
    let updateData = req.body.data
      ? JSON.parse(req.body.data)
      : { ...req.body };

    if (req.file) {
      const tempPath = req.file.path; // temp folder
      const pdfsDir = path.join(process.cwd(), "uploads", "pdfs");

      // Create pdfs folder if it doesn't exist
      if (!fs.existsSync(pdfsDir)) {
        fs.mkdirSync(pdfsDir, { recursive: true });
      }

      const targetPath = path.join(pdfsDir, req.file.filename);

      // Move file from temp → pdfs
      fs.renameSync(tempPath, targetPath);

      // Update pdfUrl
      updateData.pdfUrl = `/api/uploads/pdfs/${req.file.filename}`;
    }

    report = await AnnualReport.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "AnnualReport updated successfully",
      data: report,
    });
  } catch (error) {
    console.error("Error updating report:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ------------------------------------------------------------
  DELETE REPORT
------------------------------------------------------------- */
exports.deleteReport = async (req, res) => {
  try {
    const report = await AnnualReport.findById(req.params.id);
    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "Report not found" });
    }

    // Delete PDF from disk
    if (report.pdfUrl) {
      const pdfPath = path.join(process.cwd(), report.pdfUrl);
      if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);
    }

    await report.deleteOne();

    res.json({ success: true, message: "Report deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ------------------------------------------------------------
  INCREMENT DOWNLOAD COUNT
------------------------------------------------------------- */
exports.incrementDownload = async (req, res) => {
  try {
    const report = await AnnualReport.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloadCount: 1 } },
      { new: true }
    );

    if (!report) {
      return res
        .status(404)
        .json({ success: false, message: "Report not found" });
    }

    res.json({ success: true, message: "Download count incremented" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
