const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    mission: {
      type: String,
      required: [true, "Mission is required"],
    },
    vision: {
      type: String,
      required: [true, "Vision is required"],
    },
    values: [
      {
        title: String,
        description: String,
        icon: String,
      },
    ],
    images: [
      {
        type: String,
      },
    ],
    stats: [
      {
        number: String,
        label: String,
        icon: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("About", aboutSchema);
