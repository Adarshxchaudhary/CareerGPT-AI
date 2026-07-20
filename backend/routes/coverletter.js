import express from "express";
import { generateAI } from "../services/groqAI.js";

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        const { jobDescription } = req.body;

        if (!jobDescription) {

            return res.status(400).json({

                success:false,
                message:"Job Description is required."

            });

        }

        const prompt = `

You are a professional HR manager.

Write an ATS-friendly cover letter for the following Job Description.

Job Description:

${jobDescription}

Instructions:

- Professional tone
- Around 300-400 words
- Do NOT use Markdown
- Do NOT use JSON
- Do NOT use headings
- Return ONLY the cover letter text.

`;

        const result = await generateAI(prompt);

        const coverLetter = result
            .replace(/```/g,"")
            .trim();

        res.json({

            success:true,
            coverLetter

        });

    }

    catch(error){

        console.error(error);

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

});

export default router;