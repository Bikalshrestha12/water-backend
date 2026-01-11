const Gallery = require("../models/Gallery");
const path = require("path");
const fs = require("fs");

// @desc    Get all gallery items
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find();
    res.json({
      success: true,
      count: gallery.length,
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create gallery item
// @route   POST /api/gallery
// @access  Private/Admin
const createGallery = async (req, res) => {
  try {
    if (!req.body.image) {
      return res
        .status(400)
        .json({ success: false, message: "Image URL is required" });
    }

    const gallery = await Gallery.create(req.body);

    res.status(201).json({
      success: true,
      message: "Gallery item created successfully",
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update gallery item
// @route   PUT /api/gallery/:id
// @access  Private/Admin
const updateGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!gallery) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery item not found" });
    }

    res.json({
      success: true,
      message: "Gallery item updated successfully",
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete gallery item
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      return res
        .status(404)
        .json({ success: false, message: "Gallery item not found" });
    }

    // Optionally remove local file
    if (gallery.image) {
      const filePath = path.join(process.cwd(), gallery.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await gallery.deleteOne();

    res.json({ success: true, message: "Gallery item deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getGallery,
  createGallery,
  updateGallery,
  deleteGallery,
};
