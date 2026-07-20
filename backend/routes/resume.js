import express from "express";
import fs from "fs";

import upload from "../middleware/upload.js";
import { extractPdfText } from "../utils/pdfExtractor.js";
import { analyzeResume } from "../services/resumeAI.js";

const router = express.Router();

router.post("/", upload.single("resume"), async (req, res) => {

    console.log("========== RESUME API ==========");
    console.log("Request received");

    let filePath = null;

    try {

        console.log("After upload middleware");

        if (!req.file) {
            console.log("No file received");
            return res.status(400).json({
                success: false,
                message: "Please upload a resume."
            });
        }

        console.log("File:", req.file.originalname);

        filePath = req.file.path;

        console.log("Extracting PDF...");

        const text = await extractPdfText(filePath);

        console.log("PDF extracted");

        console.log("Text length:", text.length);

        console.log("Calling AI...");

        const analysis = await analyzeResume(text);

        console.log("AI completed");

        return res.json({
            success: true,
            analysis
        });

    } catch (err) {

        console.error("RESUME ERROR:");
        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    } finally {

        console.log("Cleaning temp file");

        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        console.log("========== END ==========");
    }

});
export default router;