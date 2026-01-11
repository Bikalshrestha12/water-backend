// import Application from "../models/Application.js";
// import multer from "multer";
// import path from "path";

// // Setup multer
// const storage = multer.diskStorage({
//   destination(req, file, cb) {
//     cb(null, "uploads/");
//   },
//   filename(req, file, cb) {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });
// export const upload = multer({ storage });

// // Submit application
// export const submitApplication = async (req, res) => {
//   const { fullName, email, phone, coverLetter, job } = req.body;
//   if (!req.file)
//     return res.status(400).json({ success: false, message: "Resume required" });

//   const application = await Application.create({
//     fullName,
//     email,
//     phone,
//     coverLetter,
//     resume: req.file.path,
//     job,
//     user: req.user._id,
//   });

//   res
//     .status(201)
//     .json({
//       success: true,
//       data: application,
//       message: "Application submitted",
//     });
// };

const Application = require("../models/Application");
const Vacancy = require("../models/Vacancy");

// Create application
const createApplication = async (req, res) => {
  // console.log("req.body", req.body);
  // console.log("req.file", req.file);

  try {
    const { vacancyId, fullName, email, phone, coverLetter } = req.body;

    const vacancy = await Vacancy.findById(vacancyId);
    console.log("Submitting application for vacancyId:", vacancyId);
    if (!vacancy) {
      return res
        .status(404)
        .json({ success: false, message: "Vacancy not found" });
    }

    const application = await Application.create({
      user: req.user.id,
      job: vacancyId,
      fullName,
      email,
      phone,
      coverLetter,
      resume: req.file?.path,
    });

    res.status(201).json({ success: true, data: application });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get my applications
// const getMyApplications = async (req, res) => {
//   const apps = await Application.find({ user: req.user.id }).populate(
//     "vacancy"
//   );
//   res.json({ success: true, data: apps });
// };
const getMyApplications = async (req, res) => {
  const apps = await Application.find({ user: req.user.id }).populate("job");
  res.json({ success: true, data: apps });
};

// Admin: get all applications
// const getAllApplications = async (req, res) => {
//   const apps = await Application.find().populate("job").populate("user");
//   res.json({ success: true, data: apps });
// };
const getAllApplications = async (req, res) => {
  try {
    const apps = await Application.find().populate("job").populate("user");
    res.json({ success: true, data: apps });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin: update status
const handleStatusUpdate = async (appId, newStatus) => {
  try {
    const res = await applicationAPI.updateApplicationStatus(
      appId,
      newStatus,
      token
    );
    if (res.data.success) {
      // Update local state
      setApplications((prev) =>
        prev.map((app) =>
          app._id === appId ? { ...app, status: newStatus } : app
        )
      );
      setSelectedApp((prev) => ({ ...prev, status: newStatus }));
      toast.success(`Application ${newStatus.toLowerCase()} successfully!`);
    }
  } catch (err) {
    toast.error("Failed to update status.");
  }
};

// EXPORT ALL CONTROLLERS AS OBJECT
module.exports = {
  createApplication,
  getMyApplications,
  getAllApplications,
  handleStatusUpdate,
};
