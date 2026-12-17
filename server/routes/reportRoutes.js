const express = require("express");
const {
  createReport, getMyReports, getAllReports, updateReport,
  updateStatus, deleteReport, getStats
} = require("../controllers/reportController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.post("/", authorize("User"), createReport);
router.get("/my", authorize("User"), getMyReports);
router.get("/stats", authorize("Admin"), getStats);
router.get("/", authorize("Admin"), getAllReports);
router.put("/:id", authorize("User"), updateReport);
router.patch("/:id/status", authorize("Admin"), updateStatus);
router.delete("/:id", authorize("User", "Admin"), deleteReport);

module.exports = router;
