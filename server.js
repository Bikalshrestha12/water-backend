// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const connectDB = require("./config/db");
// const app = require("./app");

// connectDB();

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST"],
//   },
// });

// // Socket.IO events
// io.on("connection", (socket) => {
//   console.log("New client connected:", socket.id);

//   socket.on("message", (data) => {
//     console.log("Message received:", data);
//     // broadcast to all clients
//     io.emit("message", data);
//   });

//   socket.on("disconnect", () => {
//     console.log("Client disconnected:", socket.id);
//   });
// });

// const PORT = process.env.PORT || 5000;

// // const server = app.listen(PORT, () => {
// //   console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
// // });

// process.on("unhandledRejection", (err) => {
//   console.error("Unhandled Rejection:", err);
//   server.close(() => process.exit(1));
// });

// process.on("uncaughtException", (err) => {
//   console.error("Uncaught Exception:", err);
//   process.exit(1);
// });

// // // Handle unhandled promise rejections
// // process.on("unhandledRejection", (err, promise) => {
// //   console.log("Error:", err.message);
// //   // Close server & exit process
// //   server.close(() => {
// //     process.exit(1);
// //   });
// // });

// // // Handle uncaught exceptions
// // process.on("uncaughtException", (err) => {
// //   console.log("Error:", err.message);
// //   process.exit(1);
// // });

const http = require("http");
const { Server } = require("socket.io");
const app = require("./app"); // import configured app

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});
// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//   },
// });

// Socket.IO events
io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  socket.on("message", (data) => {
    console.log("Message received:", data);
    io.emit("message", data);
  });

  socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});
