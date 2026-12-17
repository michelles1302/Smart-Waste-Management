const mongoose = require("mongoose");

const wasteReportSchema = new mongoose.Schema({
  area: { type: String, required: true, trim: true, maxlength: 120 },
  landmark: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  wasteType: {
    type: String,
    required: true,
    enum: ["Household", "Plastic", "Construction", "Other"]
  },
  status: {
    type: String,
    enum: ["Reported", "In Progress", "Collected"],
    default: "Reported"
  },
  reportedBy: {
    type: require("mongoose").Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("WasteReport", wasteReportSchema);
