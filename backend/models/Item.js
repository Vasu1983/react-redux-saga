const mongoose = require("mongoose"); // Import mongoose for MongoDB schema definition

// Define schema for Item with required title and description fields
const itemSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Title must be a string and required
  description: { type: String, required: true }, // Description must be string and required
});

// Export the model based on the schema named 'Item'
module.exports = mongoose.model("Item", itemSchema);
