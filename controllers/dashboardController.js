// const Order = require("../models/Order");
// const Product = require("../models/Product");
// const User = require("../models/User");
// const Service = require("../models/Service");
// const Member = require("../models/Member");
// const Contact = require("../models/Contact");

// // @desc    Get dashboard statistics
// // @route   GET /api/dashboard/stats
// // @access  Private/Admin
// const getDashboardStats = async (req, res) => {
//   try {
//     // Get counts
//     const totalUsers = await User.countDocuments();
//     const totalProducts = await Product.countDocuments();
//     const totalOrders = await Order.countDocuments();
//     const totalServices = await Service.countDocuments();
//     const totalMembers = await Member.countDocuments();
//     const totalContacts = await Contact.countDocuments();

//     // Get revenue stats
//     const revenueStats = await Order.aggregate([
//       {
//         $match: {
//           paymentStatus: "paid",
//           createdAt: {
//             $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
//           },
//         },
//       },
//       {
//         $group: {
//           _id: null,
//           totalRevenue: { $sum: "$total" },
//           averageOrder: { $avg: "$total" },
//           orderCount: { $sum: 1 },
//         },
//       },
//     ]);

//     // Get recent orders
//     const recentOrders = await Order.find()
//       .populate("user", "name email")
//       .sort("-createdAt")
//       .limit(5);

//     // Get low stock products
//     const lowStockProducts = await Product.find({
//       trackQuantity: true,
//       quantity: { $lte: 10 },
//     }).limit(5);

//     const stats = {
//       counts: {
//         totalUsers,
//         totalProducts,
//         totalOrders,
//         totalServices,
//         totalMembers,
//         totalContacts,
//       },
//       revenue: revenueStats[0] || {
//         totalRevenue: 0,
//         averageOrder: 0,
//         orderCount: 0,
//       },
//       recentOrders,
//       lowStockProducts,
//     };

//     res.json({
//       success: true,
//       data: stats,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// module.exports = {
//   getDashboardStats,
// };

// controllers/dashboardController.js

const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const Service = require("../models/Service");
const Member = require("../models/Member");
const Contact = require("../models/Contact");

// -------------------------------------------------------------
// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
// -------------------------------------------------------------
const getDashboardStats = async (req, res) => {
  try {
    // Count all major collections
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalServices,
      totalMembers,
      totalContacts,
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Service.countDocuments(),
      Member.countDocuments(),
      Contact.countDocuments(),
    ]);

    // Current month first day
    const firstDayOfMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );

    // Calculate revenue (paid orders this month)
    const revenueStats = await Order.aggregate([
      {
        $match: {
          paymentStatus: "paid",
          createdAt: { $gte: firstDayOfMonth },
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total" },
          averageOrder: { $avg: "$total" },
          orderCount: { $sum: 1 },
        },
      },
    ]);

    // Recent orders
    const recentOrders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    // Low stock products
    const lowStockProducts = await Product.find({
      trackQuantity: true,
      quantity: { $lte: 10 },
    }).limit(5);

    res.json({
      success: true,
      data: {
        counts: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalServices,
          totalMembers,
          totalContacts,
        },
        revenue: revenueStats[0] || {
          totalRevenue: 0,
          averageOrder: 0,
          orderCount: 0,
        },
        recentOrders,
        lowStockProducts,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// -------------------------------------------------------------
// @desc    Get monthly sales for chart
// @route   GET /api/dashboard/monthly-sales
// @access  Private/Admin
// -------------------------------------------------------------
// const getMonthlySales = async (req, res) => {
//   try {
//     const sales = await Order.aggregate([
//       {
//         $match: { paymentStatus: "paid" },
//       },
//       {
//         $group: {
//           _id: { $month: "$createdAt" },
//           totalSales: { $sum: "$total" },
//         },
//       },
//       { $sort: { _id: 1 } },
//     ]);

//     res.json({
//       success: true,
//       data: sales,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
const getMonthlySales = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();

    const sales = await Order.aggregate([
      {
        $match: {
          paymentStatus: "paid",
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalSales: { $sum: "$total" },
          totalOrders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// -------------------------------------------------------------
// @desc    Get product category distribution
// @route   GET /api/dashboard/category-distribution
// @access  Private/Admin
// -------------------------------------------------------------
const getCategoryDistribution = async (req, res) => {
  try {
    const distribution = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: distribution,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// -------------------------------------------------------------
// @desc    Get best selling products
// @route   GET /api/dashboard/best-selling
// @access  Private/Admin
// -------------------------------------------------------------
const getBestSelling = async (req, res) => {
  try {
    const bestSelling = await Order.aggregate([
      { $unwind: "$orderItems" },
      {
        $group: {
          _id: "$orderItems.product",
          totalSold: { $sum: "$orderItems.quantity" },
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      success: true,
      data: bestSelling,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Export everything
module.exports = {
  getDashboardStats,
  getMonthlySales,
  getCategoryDistribution,
  getBestSelling,
};
