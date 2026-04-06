const mongoose = require("mongoose");

const ResearchPageSchema = new mongoose.Schema({
  title: String,

  slug: {
    type: String,
    unique: true,
  },

  category: String, // services | formation | module

  description: String,

  content: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("ResearchPage", ResearchPageSchema);