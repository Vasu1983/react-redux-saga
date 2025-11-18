const express = require("express");
const app = express(); // Initialize Express app
const mongoose = require("mongoose");
const cors = require("cors");
const itemsRouter = require("./routes/Items"); // Import items API routes
const cookieParser=require('cookie-parser');
app.use(cors()); // Apply CORS middleware globally to enable client requests
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// The error "Cannot read properties of undefined (reading 'password')" happens because req.body is undefined. 
// This is usually caused by missing body-parsing middleware in your Express app. To fix it, add the following line near the top of your main server file, 
// before your routes:

app.use(cookieParser());
// Connect to local MongoDB database named infinite_scroll_demo
mongoose.connect("mongodb://localhost:27017/infinite_scroll_demo", {
    useNewUrlParser: true, // Use new URL parser for MongoDB driver
    useUnifiedTopology: true, // Use new server monitoring engine
  })
  .then(() => console.log("MongoDB connected")) // Log on successful connection
  .catch((err) => console.error(err)); // Log errors if connection fails

// Mount items router on /api/items path
app.use("/api/items", itemsRouter);

module.exports = app; // Export app for server.js to use
