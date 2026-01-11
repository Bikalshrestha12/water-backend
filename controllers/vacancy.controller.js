const Vacancy = require("../models/Vacancy");
const mongoose = require("mongoose");

/**
 * @desc    Public - Get active vacancies
 * @route   GET /api/vacancies
 * @access  Public
 */
exports.getPublicVacancies = async (req, res) => {
  try {
    const vacancies = await Vacancy.find({
      status: "active",
      applicationDeadline: { $gte: new Date() },
    }).sort("-createdAt");

    res.json({
      success: true,
      count: vacancies.length,
      data: vacancies,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Admin - Get all vacancies
 * @route   GET /api/vacancies/admin
 * @access  Private/Admin
 */
exports.getAdminVacancies = async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort("-createdAt");

    res.json({
      success: true,
      count: vacancies.length,
      data: vacancies,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get single vacancy (increment views)
 * @route   GET /api/vacancies/:id
 * @access  Public
 */
exports.getVacancyById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }

    const vacancy = await Vacancy.findOneAndUpdate(
      {
        _id: req.params.id,
        status: "active",
        applicationDeadline: { $gte: new Date() },
      },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!vacancy) {
      return res
        .status(404)
        .json({ success: false, message: "Vacancy not found" });
    }

    res.json({ success: true, data: vacancy });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Create vacancy
 * @route   POST /api/vacancies
 * @access  Private/Admin
 */
exports.createVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.create(req.body);

    res.status(201).json({
      success: true,
      message: "Vacancy created",
      data: vacancy,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Update vacancy
 * @route   PUT /api/vacancies/:id
 * @access  Private/Admin
 */
exports.updateVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!vacancy) {
      return res
        .status(404)
        .json({ success: false, message: "Vacancy not found" });
    }

    res.json({
      success: true,
      message: "Vacancy updated",
      data: vacancy,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Delete vacancy
 * @route   DELETE /api/vacancies/:id
 * @access  Private/Admin
 */
exports.deleteVacancy = async (req, res) => {
  try {
    const vacancy = await Vacancy.findByIdAndDelete(req.params.id);

    if (!vacancy) {
      return res
        .status(404)
        .json({ success: false, message: "Vacancy not found" });
    }

    res.json({
      success: true,
      message: "Vacancy deleted",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
