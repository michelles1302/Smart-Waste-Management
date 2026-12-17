const mongoose = require("mongoose");
const WasteReport = require("../models/WasteReport");

const allowedTypes = ["Household", "Plastic", "Construction", "Other"];

function validateReportBody(body, partial = false) {
  const fields = ["area", "landmark", "description", "wasteType"];
  for (const field of fields) {
    if (!partial || body[field] !== undefined) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return `${field} is required`;
      }
    }
  }
  if (body.description !== undefined && body.description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  if (body.wasteType !== undefined && !allowedTypes.includes(body.wasteType)) {
    return "Invalid waste type";
  }
  if (body.status !== undefined) return "Status cannot be set through this operation";
  return null;
}

exports.createReport = async (req, res, next) => {
  try {
    const problem = validateReportBody(req.body);
    if (problem) return res.status(400).json({ success: false, message: problem });

    const report = await WasteReport.create({
      area: req.body.area.trim(),
      landmark: req.body.landmark.trim(),
      description: req.body.description.trim(),
      wasteType: req.body.wasteType,
      reportedBy: req.user._id
    });
    res.status(201).json({ success: true, message: "Waste report created", data: report });
  } catch (error) { next(error); }
};

exports.getMyReports = async (req, res, next) => {
  try {
    const reports = await WasteReport.find({ reportedBy: req.user._id }).sort({ date: -1 });
    res.json({ success: true, count: reports.length, data: reports });
  } catch (error) { next(error); }
};

exports.getAllReports = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      if (!["Reported", "In Progress", "Collected"].includes(req.query.status)) {
        return res.status(400).json({ success: false, message: "Invalid status filter" });
      }
      filter.status = req.query.status;
    }
    const reports = await WasteReport.find(filter)
      .populate("reportedBy", "name email")
      .sort({ date: -1 });
    res.json({ success: true, count: reports.length, data: reports });
  } catch (error) { next(error); }
};

exports.updateReport = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid report ID" });
    }
    const problem = validateReportBody(req.body, true);
    if (problem) return res.status(400).json({ success: false, message: problem });

    const report = await WasteReport.findOne({ _id: req.params.id, reportedBy: req.user._id });
    if (!report) return res.status(404).json({ success: false, message: "Report not found" });
    if (report.status !== "Reported") {
      return res.status(403).json({ success: false, message: "Only Reported items can be edited" });
    }

    ["area", "landmark", "description", "wasteType"].forEach((field) => {
      if (req.body[field] !== undefined) report[field] = req.body[field].trim();
    });
    await report.save();
    res.json({ success: true, message: "Report updated", data: report });
  } catch (error) { next(error); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid report ID" });
    }
    const { status } = req.body;
    const allowed = ["Reported", "In Progress", "Collected"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const report = await WasteReport.findById(req.params.id);
    if (!report) return res.status(404).json({ success: false, message: "Report not found" });

    const nextStatus = {
      "Reported": "In Progress",
      "In Progress": "Collected",
      "Collected": null
    };
    if (status !== report.status && nextStatus[report.status] !== status) {
      return res.status(400).json({ success: false, message: "Status must move from Reported to In Progress to Collected" });
    }
    report.status = status;
    await report.save();
    res.json({ success: true, message: "Report status updated", data: report });
  } catch (error) { next(error); }
};

exports.deleteReport = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid report ID" });
    }
    const filter = req.user.role === "Admin"
      ? { _id: req.params.id }
      : { _id: req.params.id, reportedBy: req.user._id };

    const report = await WasteReport.findOne(filter);
    if (!report) return res.status(404).json({ success: false, message: "Report not found" });
    if (req.user.role === "User" && report.status !== "Reported") {
      return res.status(403).json({ success: false, message: "You can delete only Reported items" });
    }

    await report.deleteOne();
    res.json({ success: true, message: "Report deleted" });
  } catch (error) { next(error); }
};

exports.getStats = async (req, res, next) => {
  try {
    const counts = await WasteReport.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    const stats = { Reported: 0, "In Progress": 0, Collected: 0 };
    counts.forEach((item) => { stats[item._id] = item.count; });
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
};
