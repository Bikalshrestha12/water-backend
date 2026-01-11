// const Service = require("../models/Service");
// const APIFeatures = require("../utils/apiFeatures");

// // @desc    Get all services
// // @route   GET /api/services
// // @access  Public
// const getServices = async (req, res) => {
//   try {
//     const features = new APIFeatures(Service.find(), req.query)
//       .search()
//       .filter()
//       .sort()
//       .paginate()
//       .limitFields();

//     const services = await features.query;

//     res.json({
//       success: true,
//       count: services.length,
//       data: services,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Get single service
// // @route   GET /api/services/:id
// // @access  Public
// const getService = async (req, res) => {
//   try {
//     const service = await Service.findById(req.params.id);

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     res.json({
//       success: true,
//       data: service,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Create service
// // @route   POST /api/services
// // @access  Private/Admin
// const createService = async (req, res) => {
//   try {
//     const service = await Service.create(req.body);

//     res.status(201).json({
//       success: true,
//       message: "Service created successfully",
//       data: service,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Update service
// // @route   PUT /api/services/:id
// // @access  Private/Admin
// const updateService = async (req, res) => {
//   try {
//     let service = await Service.findById(req.params.id);

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     service = await Service.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     });

//     res.json({
//       success: true,
//       message: "Service updated successfully",
//       data: service,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // @desc    Delete service
// // @route   DELETE /api/services/:id
// // @access  Private/Admin
// const deleteService = async (req, res) => {
//   try {
//     const service = await Service.findById(req.params.id);

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     await Service.findByIdAndDelete(req.params.id);

//     res.json({
//       success: true,
//       message: "Service deleted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// module.exports = {
//   getServices,
//   getService,
//   createService,
//   updateService,
//   deleteService,
// };

const mongoose = require("mongoose");
const Service = require("../models/Service");
const APIFeatures = require("../utils/apiFeatures");
const fs = require("fs");
const path = require("path");

// GET all services
const getServices = async (req, res) => {
  try {
    const features = new APIFeatures(Service.find(), req.query)
      .search()
      .filter()
      .sort()
      .paginate()
      .limitFields();

    const services = await features.query;
    res
      .status(200)
      .json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET single service
const getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// CREATE service
const createService = async (req, res) => {
  try {
    // Only set image if a file was uploaded
    if (req.file && req.file.filename) req.body.image = req.file.filename;

    // Parse subServices if sent as string
    if (req.body.subServices && typeof req.body.subServices === "string") {
      req.body.subServices = JSON.parse(req.body.subServices);
    }

    const service = await Service.create(req.body);
    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE service
const updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });

    if (req.file && req.file.filename) req.body.image = req.file.filename;

    if (req.body.subServices && typeof req.body.subServices === "string") {
      req.body.subServices = JSON.parse(req.body.subServices);
    }

    service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE service
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid service ID" });
    }

    const service = await Service.findById(id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }

    // Delete image if exists
    if (service.image) {
      const imagePath = path.join(
        process.cwd(),
        "uploads",
        "images",
        service.image
      );
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Delete the service
    await service.deleteOne();

    res
      .status(200)
      .json({ success: true, message: "Service deleted successfully" });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
};
