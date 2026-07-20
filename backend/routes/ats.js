import express from "express";
import fs from "fs";

import upload from "../middleware/upload.js";
import { extractPdfText } from "../utils/pdfExtractor.js";

import { analyzeATS } from "../services/atsAI.js";

const router = express.Router();

router.post("/", upload.single("resume"), async (req, res) => {

    let filePath = null;

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,
                message: "Resume not uploaded."

            });

        }

        filePath = req.file.path;

        const text = await extractPdfText(filePath);
       console.log("========== ATS ROUTE ==========");
       console.log("Calling analyzeATS...");
        const analysis = await analyzeATS(text);

        res.json({

            success: true,
            analysis

        });

    }

    catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: "ATS Analysis Failed"

        });

    }

    finally {

        if (filePath && fs.existsSync(filePath)) {

            fs.unlinkSync(filePath);

        }

    }

});

export default router;