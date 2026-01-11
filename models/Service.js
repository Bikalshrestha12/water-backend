// const mongoose = require("mongoose");

// const serviceSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: [true, "Service title is required"],
//       trim: true,
//     },
//     description: {
//       type: String,
//       required: [true, "Service description is required"],
//     },
//     icon: {
//       type: String,
//       default: "💧",
//     },
//     image: {
//       type: String,
//       default: null,
//     },
//     features: [
//       {
//         type: String,
//       },
//     ],
//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//     },
//     order: {
//       type: Number,
//       default: 0,
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model("Service", serviceSchema);

const mongoose = require("mongoose");

const subServiceSchema = new mongoose.Schema(
  {
    type: { type: String },
    locations: [String],
    description: String,
    contact: String,
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    location: { type: String },
    contact: { type: String },
    image: { type: String }, // Optional: store uploaded image URL/path
    subServices: [subServiceSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
