const mongoose = require("mongoose");

const annualReportSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: { type: Number, required: true },
    description: { type: String, default: "" },
    highlights: { type: [String], default: [] },
    financials: {
      revenue: { type: Number, default: 0 },
      profit: { type: Number, default: 0 },
      growth: { type: Number, default: 0 },
    },
    pdfUrl: { type: String, required: true },
    viewCount: { type: Number, default: 0 },
    downloadCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AnnualReport", annualReportSchema);

// const mongoose = require("mongoose");

// const annualReportSchema = new mongoose.Schema(
//   {
//     year: {
//       type: String,
//       required: [true, "Year is required"],
//       unique: true,
//     },
//     title: {
//       type: String,
//       required: [true, "Title is required"],
//     },
//     description: String,
//     pdfUrl: {
//       type: String,
//       required: [true, "PDF URL is required"],
//     },
//     thumbnail: String,
//     fileSize: Number,
//     downloadCount: {
//       type: Number,
//       default: 0,
//     },
//     viewCount: {
//       type: Number,
//       default: 0,
//     },
//     status: {
//       type: String,
//       enum: ["published", "draft"],
//       default: "published",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model("AnnualReport", annualReportSchema);
