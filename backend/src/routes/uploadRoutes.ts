import express from "express";
import { uploadCSV, importCRMData } from "../controllers/uploadController";
import { upload } from "../middleware/upload";

const router = express.Router();

// Test Route
router.get("/test", (req, res) => {
  res.json({
    message: "Upload routes are working",
  });
});

// Upload CSV
router.post("/upload", upload.single("file"), uploadCSV);

// AI Import Route
router.post("/import", importCRMData);

export default router;