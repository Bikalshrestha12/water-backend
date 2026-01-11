const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
// const createOrder = async (req, res) => {
//   try {
//     const { items, shippingAddress, billingAddress, paymentMethod, notes } =
//       req.body;

//     // Calculate totals
//     let subtotal = 0;
//     const orderItems = [];

//     for (const item of items) {
//       const product = await Product.findById(item.product);

//       if (!product) {
//         return res.status(404).json({
//           success: false,
//           message: `Product not found: ${item.product}`,
//         });
//       }

//       if (product.trackQuantity && product.quantity < item.quantity) {
//         return res.status(400).json({
//           success: false,
//           message: `Insufficient quantity for ${product.name}`,
//         });
//       }

//       const itemTotal = product.price * item.quantity;
//       subtotal += itemTotal;

//       orderItems.push({
//         product: item.product,
//         variant: item.variant,
//         quantity: item.quantity,
//         price: product.price,
//       });

//       // Update product quantity
//       if (product.trackQuantity) {
//         product.quantity -= item.quantity;
//         await product.save();
//       }
//     }

//     const tax = subtotal * 0.08; // 8% tax
//     const shipping = subtotal > 100 ? 0 : 9.99;
//     const total = subtotal + tax + shipping;

//     const order = await Order.create({
//       user: req.user.id,
//       items: orderItems,
//       subtotal,
//       tax,
//       shipping,
//       total,
//       shippingAddress,
//       billingAddress: billingAddress || shippingAddress,
//       paymentMethod,
//       notes,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Order created successfully",
//       data: order,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, billingAddress, paymentMethod, notes } =
      req.body;

    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No order items provided" });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product)
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product}`,
        });

      if (product.trackQuantity && product.quantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient quantity for ${product.name}`,
        });
      }

      subtotal += product.price * item.quantity;

      orderItems.push({
        product: item.product,
        variant: item.variant,
        quantity: item.quantity,
        price: product.price,
      });

      if (product.trackQuantity) {
        product.quantity -= item.quantity;
        await product.save();
      }
    }

    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + tax + shipping;

    // ✅ Generate orderNumber here
    const count = await Order.countDocuments();
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${(count + 1)
      .toString()
      .padStart(4, "0")}`;

    const order = new Order({
      orderNumber, // set it manually
      user: req.user.id,
      items: orderItems,
      subtotal,
      tax,
      shipping,
      total,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      paymentMethod,
      notes,
    });

    await order.save(); // now validation passes

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product", "name images")
      .sort("-createdAt");

    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
// const getOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id)
//       .populate("user", "name email")
//       .populate("items.product", "name images");

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: "Order not found",
//       });
//     }

//     // Make sure user owns order or is admin
//     if (
//       order.user._id.toString() !== req.user.id &&
//       req.user.role !== "admin"
//     ) {
//       return res.status(403).json({
//         success: false,
//         message: "Not authorized to access this order",
//       });
//     }

//     res.json({
//       success: true,
//       data: order,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.product", "name price"); // populate product info

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
// const getOrders = async (req, res) => {
//   try {
//     const orders = await Order.find()
//       .populate("user", "name email")
//       .sort("-createdAt");

//     res.json({
//       success: true,
//       count: orders.length,
//       data: orders,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email") // populate user
      .populate("items.product", "name images") // populate product in items
      .sort("-createdAt");

    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Admin
// const updateOrder = async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);

//     if (!order) {
//       return res.status(404).json({
//         success: false,
//         message: "Order not found",
//       });
//     }

//     const updatedOrder = await Order.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     ).populate("user", "name email");

//     res.json({
//       success: true,
//       message: "Order updated successfully",
//       data: updatedOrder,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const updateOrder = async (req, res) => {
  console.log(req.body);
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id).populate("items.product");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Reduce variant stock ONLY when changing to shipped
    if (status === "shipped" && order.status !== "shipped") {
      for (const item of order.items) {
        const product = await Product.findById(item.product._id);

        if (!product) {
          return res.status(404).json({
            success: false,
            message: "Product not found",
          });
        }

        // ✅ CASE 1: Product HAS variants AND order item HAS variant
        if (product.variants.length > 0 && item.variant?.color) {
          const variant = product.variants.find(
            (v) =>
              v.color === item.variant.color &&
              (v.size || "") === (item.variant.size || "")
          );

          if (!variant) {
            return res.status(400).json({
              success: false,
              message: `Variant not found for ${product.name}`,
            });
          }

          if (variant.stock < item.quantity) {
            return res.status(400).json({
              success: false,
              message: `Insufficient stock for ${product.name}`,
            });
          }

          variant.stock -= item.quantity;
        }
        // ✅ CASE 2: Product WITHOUT variants → use inStock
        else {
          if (product.inStock < item.quantity) {
            return res.status(400).json({
              success: false,
              message: `Insufficient stock for ${product.name}`,
            });
          }

          product.inStock -= item.quantity;
        }

        // 🔄 Sync total stock
        product.inStock = product.variants.length
          ? product.variants.reduce((sum, v) => sum + v.stock, 0)
          : product.inStock;

        await product.save();
      }
    }

    // Update order
    order.status = status || order.status;
    order.paymentStatus = paymentStatus || order.paymentStatus;

    await order.save();

    const updatedOrder = await order.populate("user", "name email");

    res.json({
      success: true,
      message: "Order updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrder,
  getOrders,
  updateOrder,
};
