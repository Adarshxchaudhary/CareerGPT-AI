import express from "express";
import { generateAI } from "../services/groqAI.js";

const router = express.Router();


router.post("/", async (req, res) => {

    try {


        const {
            goal,
            level
        } = req.body;



        if (!goal || !level) {

            return res.status(400).json({

                success:false,

                message:"Career goal and level are required"

            });

        }



        const prompt = `

You are CareerGPT AI Career Mentor.

Create a personalized 6 month career roadmap.

Career Goal:
${goal}

Current Level:
${level}


Return ONLY valid JSON.

No markdown.
No explanations.
No code blocks.


JSON FORMAT:

{
"title":"",
"overview":"",
"months":[
{
"month":1,
"title":"",
"goal":"",
"skills":[
{
"name":"",
"priority":""
}
],
"projects":[
{
"title":"",
"difficulty":"",
"duration":""
}
],
"resources":[
{
"title":"",
"type":""
}
]
}
],
"certifications":[],
"jobPreparation":[]
}


Rules:

- Create exactly 6 months.
- Month values must be 1 to 6.
- Include practical projects.
- Include free learning resources.
- Include job preparation steps.
- Focus on current industry skills.

`;



        let result =
        await generateAI(prompt);



        console.log(
            "Groq Roadmap Response:",
            result
        );



        // Remove markdown

        let cleanJSON =
        result
        .replace(/```json/gi,"")
        .replace(/```/g,"")
        .trim();



        // Extract JSON object

        const start =
        cleanJSON.indexOf("{");


        const end =
        cleanJSON.lastIndexOf("}");



        if(start !== -1 && end !== -1){

            cleanJSON =
            cleanJSON.substring(
                start,
                end + 1
            );

        }



        let roadmap;



        try {


            roadmap =
            JSON.parse(cleanJSON);



        }
        catch(error){


            console.log(
                "Invalid JSON from Groq:"
            );

            console.log(cleanJSON);



            return res.status(500).json({

                success:false,

                message:"AI returned invalid JSON"

            });


        }



        res.json({

            success:true,

            roadmap

        });



    }
    catch(error){


        console.error(
            "Roadmap Error:",
            error.message
        );


        res.status(500).json({

            success:false,

            message:"Career Roadmap Failed"

        });


    }


});


export default router;