const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const compression = require("compression");
const mongoSanitize = require("express-mongo-sanitize");
// const xss = require("xss-clean");
const xss = require("xss");
const hpp = require("hpp");
// const rateLimit = require("express-rate-limit");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./config/database");
const path = require("path");

// Load env vars
require("dotenv").config();

// Connect to database
connectDB();

const app = express();

// Security headers
app.use(helmet());

// Rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // limit each IP to 100 requests per windowMs
//   message: {
//     success: false,
//     message: "Too many requests from this IP, please try again later.",
//   },
// });
// app.use("/api", limiter);

// Body parser
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Sanitize data
// app.use(
//   mongoSanitize({
//     replaceWith: "_",
//   })
// );
app.use((req, res, next) => {
  const sanitizeObject = (obj) => {
    if (!obj) return obj;
    Object.keys(obj).forEach((key) => {
      if (typeof obj[key] === "string") {
        obj[key] = xss(obj[key]);
      } else if (typeof obj[key] === "object") {
        sanitizeObject(obj[key]);
      }
    });
  };

  req.body = sanitizeObject(req.body) || req.body;
  req.params = sanitizeObject(req.params) || req.params;
  // DO NOT mutate req.query (getter-only)
  next();
});

// Prevent XSS attacks
// app.use(xss());

// Prevent HTTP param pollution
app.use(hpp());

// Compression
app.use(compression());

// CORS
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );

// Logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// Static files
// app.use("/uploads", express.static("uploads"));
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  "/api/uploads",
  express.static(path.join(process.cwd(), "uploads"), {
    setHeaders: (res, path) => {
      res.set("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);
app.use(
  "/images",
  express.static(path.join(process.cwd(), "uploads", "images"), {
    setHeaders: (res) => {
      res.set("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);
app.use(
  "/api/uploads/pdfs",
  express.static(path.join(process.cwd(), "uploads", "pdfs"), {
    setHeaders: (res) => {
      res.set("Cross-Origin-Resource-Policy", "cross-origin");
    },
  })
);

// Routes
app.use("/api/upload", require("./routes/upload"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/about", require("./routes/about"));
app.use("/api/services", require("./routes/services"));
app.use("/api/members", require("./routes/members"));
app.use("/api/products", require("./routes/products"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/vacancies", require("./routes/vacancies"));
app.use("/api/gallery", require("./routes/gallery"));
app.use("/api/annual-reports", require("./routes/annualReports"));
app.use("/api/settings", require("./routes/settings.routes"));
app.use("/api/application", require("./routes/application.Routes"));
app.use("/api/reviews", require("./routes/review.routes"));
app.use("/api/wishlist", require("./routes/wishlist.routes"));
app.use("/api/cart", require("./routes/cart.routes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// app.all("/:path(*)", (req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route ${req.originalUrl} not found`,
//   });
// });

// Error handler middleware
app.use(errorHandler);

module.exports = app;
