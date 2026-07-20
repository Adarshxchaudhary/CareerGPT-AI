import express from "express";
import { generateAI } from "../services/groqAI.js";

const router = express.Router();


router.post("/", async(req,res)=>{

try{


const {
    role,
    level
}=req.body;



if(!role || !level){

return res.status(400).json({

success:false,

message:"Role and level required"

});

}



const prompt = `

You are an expert technical interviewer.

Create interview preparation for:

Role:
${role}

Level:
${level}


Return ONLY valid JSON.

No markdown.
No explanations.
No code blocks.


JSON FORMAT:

{
"technicalQuestions":[
{
"question":"",
"answer":"",
"difficulty":""
}
],

"hrQuestions":[
{
"question":"",
"answer":""
}
],

"behavioralQuestions":[
{
"question":"",
"answer":""
}
],

"topicsToPrepare":[],

"interviewTips":[]

}


Rules:

- Generate 5 technical questions.
- Generate 5 HR questions.
- Generate 5 behavioral questions.
- Provide realistic interview answers.
- Focus on current industry requirements.

`;



let result =
await generateAI(prompt);



console.log(
"Groq Interview Response:",
result
);



let cleaned =
result
.replace(/```json/gi,"")
.replace(/```/g,"")
.trim();



// Extract JSON

const start =
cleaned.indexOf("{");


const end =
cleaned.lastIndexOf("}");



if(start !== -1 && end !== -1){

cleaned =
cleaned.substring(
start,
end + 1
);

}



let interview;



try{


interview =
JSON.parse(cleaned);


}
catch(error){


console.log(
"Invalid Interview JSON:"
);

console.log(cleaned);



return res.status(500).json({

success:false,

message:"AI returned invalid JSON"

});


}




res.json({

success:true,

interview

});



}
catch(error){


console.error(
"Interview Error:",
error.message
);



res.status(500).json({

success:false,

message:"Interview preparation failed"

});


}


});


export default router;