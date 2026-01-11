const Settings = require("../models/settings.model");

// GET SETTINGS
exports.getSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    res.status(200).json({ success: true, data: settings || {} });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch settings" });
  }
};

// UPDATE OR CREATE SETTINGS
exports.updateSettings = async (req, res) => {
  try {
    const existing = await Settings.findOne();
    const data = { ...req.body };

    // Handle uploaded logo
    if (req.file) {
      data.logo = "/uploads/" + req.file.filename;
    }

    // Convert boolean strings to actual booleans
    Object.keys(data).forEach((key) => {
      if (data[key] === "true") data[key] = true;
      if (data[key] === "false") data[key] = false;
      // Convert number fields
      if (
        [
          "taxRate",
          "shippingCost",
          "freeShippingThreshold",
          "sessionTimeout",
        ].includes(key)
      ) {
        data[key] = parseFloat(data[key] || 0);
      }
    });

    let updatedSettings;
    if (existing) {
      updatedSettings = await Settings.findByIdAndUpdate(existing._id, data, {
        new: true,
      });
    } else {
      updatedSettings = await Settings.create(data);
    }

    res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      data: updatedSettings,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to update settings" });
  }
};

// IMPORT SETTINGS JSON
exports.importSettings = async (req, res) => {
  try {
    const jsonData = req.body;
    const existing = await Settings.findOne();

    let updated;
    if (existing) {
      updated = await Settings.findByIdAndUpdate(existing._id, jsonData, {
        new: true,
      });
    } else {
      updated = await Settings.create(jsonData);
    }

    res.json({ success: true, message: "Settings imported", data: updated });
  } catch (error) {
    console.error(error);
    res.status(400).json({ success: false, message: "Invalid JSON data" });
  }
};
