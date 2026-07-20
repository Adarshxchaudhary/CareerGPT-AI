import express from "express";
import { generateAI } from "../services/groqAI.js";

const router = express.Router();


router.post("/", async (req, res) => {

    try {


        const {
            currentSkills,
            targetRole
        } = req.body;



        if (!currentSkills || !targetRole) {

            return res.status(400).json({

                success:false,
                message:"Skills and role required"

            });

        }



        const prompt = `

You are CareerGPT AI Career Coach.

Analyze skill gap between candidate skills and target job role.

Target Role:
${targetRole}


Current Skills:
${currentSkills}


Return ONLY JSON.

Do not add explanations.
Do not use markdown.

JSON format:

{
 "readinessScore":0,
 "summary":"",
 "matchedSkills":[],
 "missingSkills":[],
 "learningPlan":[
    {
      "skill":"",
      "resource":"",
      "duration":""
    }
 ]
}

`;



        const result =
        await generateAI(prompt);



        console.log(
            "Groq Raw Response:",
            result
        );



        // Remove markdown if AI adds it

        let cleanJSON = result
            .replace(/```json/gi,"")
            .replace(/```/g,"")
            .trim();



        // Extract JSON object if extra text exists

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



        let analysis;


        try {


            analysis =
            JSON.parse(cleanJSON);


        }
        catch(error){


            console.log(
                "JSON Parse Failed:"
            );

            console.log(cleanJSON);



            return res.status(500).json({

                success:false,

                message:"AI returned invalid JSON"

            });


        }



        res.json({

            success:true,

            analysis

        });



    }
    catch(error){


        console.error(
            "Skill Gap Error:",
            error.message
        );


        res.status(500).json({

            success:false,

            message:"Skill Gap Analysis Failed"

        });


    }

});


export default router;