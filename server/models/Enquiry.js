const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,

  course: String,
  college: String,

  service: String,
  state: String,
  source: String,

  status: {
    type: String,
    enum: ["new", "contacted", "converted"],
    default: "new",
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SiteUser",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Enquiry", enquirySchema);