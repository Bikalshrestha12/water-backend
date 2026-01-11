const About = require("../models/About");
const path = require("path");

// @desc    Get about content
// @route   GET /api/about
// @access  Public
const getAbout = async (req, res) => {
  try {
    let about = await About.findOne();

    if (!about) {
      // Create default about content if none exists
      about = await About.create({
        title: "About Everest Mineral Water",
        description:
          "We are committed to providing the highest quality mineral water to our customers.",
        mission: "To deliver pure, safe, and sustainable water solutions.",
        vision: "To be the leading mineral water provider in the region.",
        values: [
          {
            title: "Quality",
            description: "We never compromise on quality standards",
            icon: "🎯",
          },
          {
            title: "Sustainability",
            description: "Environmentally responsible practices",
            icon: "🌱",
          },
        ],
        stats: [
          {
            number: "1000+",
            label: "Happy Customers",
            icon: "😊",
          },
          {
            number: "50+",
            label: "Products",
            icon: "📦",
          },
        ],
      });
    }

    res.json({
      success: true,
      data: about,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update about content
// @route   PUT /api/about
// @access  Private/Admin
const updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();

    // Handle uploaded images
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map((file) => `/uploads/temp/${file.filename}`);
    }

    if (!about) {
      about = await About.create({
        ...req.body,
        ...(images.length > 0 && { images }),
      });
    } else {
      about = await About.findOneAndUpdate(
        {},
        {
          ...req.body,
          ...(images.length > 0 && { images }),
        },
        { new: true, runValidators: true }
      );
    }

    res.json({
      success: true,
      message: "About content updated successfully",
      data: about,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAbout,
  updateAbout,
};
