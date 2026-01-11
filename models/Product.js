// const mongoose = require("mongoose");

// const variantSchema = new mongoose.Schema({
//   color: String,
//   size: String,
//   price: Number,
//   stock: Number,
//   sku: String,
// });

// const productSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Product name is required"],
//       trim: true,
//     },
//     description: {
//       type: String,
//       required: [true, "Product description is required"],
//     },
//     category: {
//       type: String,
//       required: [true, "Category is required"],
//     },
//     price: {
//       type: Number,
//       required: [true, "Price is required"],
//       min: 0,
//     },
//     comparePrice: {
//       type: Number,
//       min: 0,
//     },
//     cost: {
//       type: Number,
//       min: 0,
//     },
//     sku: {
//       type: String,
//       unique: true,
//       sparse: true,
//     },
//     barcode: String,
//     trackQuantity: {
//       type: Boolean,
//       default: true,
//     },
//     quantity: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },
//     allowOutOfStockPurchases: {
//       type: Boolean,
//       default: false,
//     },
//     weight: Number,
//     seoTitle: String,
//     seoDescription: String,
//     status: {
//       type: String,
//       enum: ["active", "draft", "archived"],
//       default: "active",
//     },
//     images: [
//       {
//         type: String,
//       },
//     ],
//     variants: [variantSchema],
//     specifications: Map,
//     tags: [String],
//   },
//   {
//     timestamps: true,
//   }
// );

// module.exports = mongoose.model("Product", productSchema);

const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
  id: { type: String, required: true },
  color: { type: String, required: true },
  size: { type: String },
  stock: { type: Number, default: 0 },
});

const specsSchema = new mongoose.Schema({
  capacity: String,
  power: String,
  warranty: String,
  dimensions: String,
  connectivity: String,
  material: String,
  compatibility: String,
  lifespan: String,
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    images: [String],
    price: { type: Number, required: true },
    category: { type: String },
    currency: { type: String, default: "NPR" },
    inStock: { type: Number, default: 0 },
    description: String,
    specs: specsSchema,
    variants: [variantSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
