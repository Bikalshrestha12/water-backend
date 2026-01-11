const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Member name is required"],
      trim: true,
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    bio: {
      type: String,
      required: [true, "Bio is required"],
    },
    image: {
      type: String,
      default: null,
    },
    // FIXED — match frontend
    social: {
      linkedin: String,
      twitter: String,
      instagram: String,
      github: String,
      website: String,
    },

    // FIXED — match frontend naming
    joinDate: { type: Date },

    // Optional new fields the frontend sends
    expertise: [String],
    education: String,
    experience: String,
    status: {
      type: String,
      enum: ["active", "inactive", "former"],
      default: "active",
    },
    featured: { type: Boolean, default: false },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Member", memberSchema);
