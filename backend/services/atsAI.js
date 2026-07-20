import { generateAI } from "./groqAI.js";

export async function analyzeATS(text) {
 
     console.log("========== ATS AI ==========");
    console.log("ATS service called");
    const prompt = `
You are an expert ATS (Applicant Tracking System) Resume Analyzer.

Analyze this resume ONLY from an ATS perspective.

Evaluate:

- ATS Score (0-100)
- ATS Compatibility
- Resume Formatting
- Missing Keywords
- Missing Technical Skills
- Missing Technologies
- Keyword Optimization Suggestions

Return ONLY valid JSON.

{
    "atsScore":85,
    "atsCompatibility":"",
    "formatting":"",
    "missingKeywords":[],
    "missingSkills":[],
    "missingTechnologies":[],
    "improvements":[]
}

Resume:

${text}
`;

    try {

        let result = await generateAI(prompt);

        result = result
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const start = result.indexOf("{");
        const end = result.lastIndexOf("}");

        if (start !== -1 && end !== -1) {
            result = result.substring(start, end + 1);
        }

        const data = JSON.parse(result);

        return {

            atsScore: data.atsScore ?? 0,

            atsCompatibility:
                data.atsCompatibility ||
                "Not Available",

            formatting:
                data.formatting ||
                "Not Available",

            missingKeywords:
                Array.isArray(data.missingKeywords)
                ? data.missingKeywords
                : [],

            missingSkills:
                Array.isArray(data.missingSkills)
                ? data.missingSkills
                : [],

            missingTechnologies:
                Array.isArray(data.missingTechnologies)
                ? data.missingTechnologies
                : [],

            improvements:
                Array.isArray(data.improvements)
                ? data.improvements
                : []

        };

    }

    catch (error) {

        console.error("ATS AI Error:", error);

        return {

            atsScore: 0,

            atsCompatibility:
                "Unable to analyze.",

            formatting:
                "Unable to analyze.",

            missingKeywords: [],

            missingSkills: [],

            missingTechnologies: [],

            improvements: []

        };

    }

}