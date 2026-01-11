// const Product = require("../models/Product");
// const APIFeatures = require("../utils/apiFeatures");
// const path = require("path");
// const fs = require("fs");

// const baseUploadDir = path.join(process.cwd(), "uploads", "images");

// // Ensure directory exists
// if (!fs.existsSync(baseUploadDir))
//   fs.mkdirSync(baseUploadDir, { recursive: true });

// // Move file from temp to final folder
// const moveFiles = (files) => {
//   if (!files || files.length === 0) return [];

//   return files.map((file) => {
//     const finalPath = path.join(baseUploadDir, file.filename);
//     fs.renameSync(file.path, finalPath);
//     // Return the URL that matches static folder route
//     return `/api/uploads/images/${file.filename}`;
//   });
// };

// // @desc Get all products
// const getProducts = async (req, res) => {
//   try {
//     const features = new APIFeatures(Product.find(), req.query)
//       .search()
//       .filter()
//       .sort()
//       .paginate()
//       .limitFields();

//     const products = await features.query;

//     res.json({ success: true, count: products.length, data: products });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc Get single product
// const getProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product)
//       return res
//         .status(404)
//         .json({ success: false, message: "Product not found" });

//     res.json({ success: true, data: product });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc Create product
// const createProduct = async (req, res) => {
//   try {
//     const images = moveFiles(req.files);
//     const productData = { ...req.body, images };

//     const product = await Product.create(productData);

//     res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       data: product,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc Update product
// const updateProduct = async (req, res) => {
//   try {
//     let product = await Product.findById(req.params.id);
//     if (!product)
//       return res
//         .status(404)
//         .json({ success: false, message: "Product not found" });

//     const images = moveFiles(req.files);
//     const updateData = { ...req.body };
//     if (images.length > 0) updateData.images = images;

//     product = await Product.findByIdAndUpdate(req.params.id, updateData, {
//       new: true,
//       runValidators: true,
//     });

//     res.json({
//       success: true,
//       message: "Product updated successfully",
//       data: product,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // @desc Delete product
// const deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product)
//       return res
//         .status(404)
//         .json({ success: false, message: "Product not found" });

//     // Optionally delete images from disk
//     product.images.forEach((imgUrl) => {
//       const filePath = path.join(
//         process.cwd(),
//         imgUrl.replace("/api/uploads/images/", "/uploads/images/")
//       );
//       if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//     });
//     if (product.images && product.images.length > 0) {
//       product.images.forEach((imgUrl) => {
//         const filePath = path.join(
//           process.cwd(),
//           "uploads/images",
//           path.basename(imgUrl)
//         );
//         if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
//       });
//     }

//     await Product.findByIdAndDelete(req.params.id);
//     res.json({ success: true, message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// module.exports = {
//   getProducts,
//   getProduct,
//   createProduct,
//   updateProduct,
//   deleteProduct,
// };

const Product = require("../models/Product");

// Get all products (optional limit)
exports.getProducts = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 0;
    const products =
      limit > 0 ? await Product.find().limit(limit) : await Product.find();
    // res.status(200).json(products);
    res.status(200).json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id); // Use _id
    if (!product) return res.status(404).json({ message: "Product not found" });
    // res.status(200).json(product);
    res.status(200).json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    // res.status(201).json(newProduct);
    res.status(201).json({ success: true, data: newProduct });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    if (!productId || productId === "undefined") {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProduct)
      return res.status(404).json({ message: "Product not found" });
    // res.status(200).json(updatedProduct);
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct)
      return res.status(404).json({ message: "Product not found" });
    // res.status(200).json({ message: "Product deleted successfully" });
    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
