// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/upload");
// const { protect, authorize } = require("../middleware/auth");
// const {
//   getProducts,
//   getProduct,
//   createProduct,
//   updateProduct,
//   deleteProduct,
// } = require("../controllers/productController");

// router.get("/", getProducts);
// router.get("/:id", getProduct);

// router.post(
//   "/",
//   protect,
//   authorize("admin"),
//   upload.array("images", 10),
//   createProduct
// );
// router.put(
//   "/:id",
//   protect,
//   authorize("admin"),
//   upload.array("images", 10),
//   updateProduct
// );
// router.delete("/:id", protect, authorize("admin"), deleteProduct);

// module.exports = router;

const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// Routes
router.get("/", productController.getProducts); // GET /products?limit=5
router.get("/:id", productController.getProductById); // GET /products/:id
router.post("/", productController.createProduct); // POST /products
router.put("/:id", productController.updateProduct); // PUT /products/:id
router.delete("/:id", productController.deleteProduct); // DELETE /products/:id

module.exports = router;
