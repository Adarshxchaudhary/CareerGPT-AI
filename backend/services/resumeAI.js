import { generateAI } from "./groqAI.js";

export async function analyzeResume(text) {

    const prompt = `
You are an expert Resume Reviewer.

Analyze the following resume for an HR recruiter.

Return ONLY valid JSON.

{
    "summary":"",
    "strengths":[],
    "weaknesses":[],
    "recommendations":[]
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
            summary: data.summary || "",
            strengths: Array.isArray(data.strengths)
                ? data.strengths
                : [],
            weaknesses: Array.isArray(data.weaknesses)
                ? data.weaknesses
                : [],
            recommendations: Array.isArray(data.recommendations)
                ? data.recommendations
                : []
        };

    }

    catch (err) {

        console.error(err);

        return {
            summary: "Unable to analyze resume.",
            strengths: [],
            weaknesses: [],
            recommendations: []
        };

    }

}