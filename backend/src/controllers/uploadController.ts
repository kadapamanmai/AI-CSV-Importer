import { Request, Response } from "express";
import fs from "fs";
import Papa from "papaparse";
import { extractCRMData } from "../services/geminiService";

// Upload CSV and Parse
export const uploadCSV = (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No CSV file uploaded",
    });
  }

  try {
    // Read uploaded CSV
    const csvData = fs.readFileSync(req.file.path, "utf8");

    // Parse CSV into JSON
    const parsed = Papa.parse(csvData, {
      header: true,
      skipEmptyLines: true,
    });

    return res.status(200).json({
      success: true,
      message: "CSV parsed successfully!",
      totalRows: parsed.data.length,
      rows: parsed.data,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to parse CSV",
    });
  }
};

// AI Import
export const importCRMData = async (req: Request, res: Response) => {
  console.log("Import API called");

  try {
    const { rows } = req.body;

    if (!rows || !Array.isArray(rows)) {
      console.log("Rows are missing");

      return res.status(400).json({
        success: false,
        message: "Rows are required",
      });
    }

    console.log("Rows received:", rows.length);

    console.log("Calling extractCRMData...");
    const result = await extractCRMData(rows);

    console.log("extractCRMData completed");

    let records = [];

    try {
      records = JSON.parse(result);
      console.log("JSON parsed successfully");
    } catch (err) {
      console.log("JSON parse failed");
      console.log(result);
      records = [];
    }

    return res.status(200).json({
      success: true,
      imported: records.length,
      skipped: rows.length - records.length,
      records,
    });
  } catch (error) {
    console.error("Import Error:", error);

    return res.status(500).json({
      success: false,
      message: "AI Import Failed",
    });
  }
};