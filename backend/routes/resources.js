import express from "express";
import { generateAI } from "../services/groqAI.js";


const router = express.Router();



router.post("/", async (req,res)=>{


try{


const {
    role,
    level
}=req.body;



if(!role){

return res.status(400).json({

success:false,

message:"Career role is required"

});

}



const prompt = `

You are an expert career mentor.

Create a personalized learning resource roadmap.


Career Role:

${role}


Current Level:

${level || "Beginner"}



Return ONLY valid JSON.

No markdown.
No explanations.
No code blocks.



JSON FORMAT:


{

"role":"",

"level":"",


"courses":[

{
"title":"",
"provider":"",
"level":"",
"free":true,
"description":""
}

],


"youtube":[

{
"channel":"",
"topic":""
}

],


"books":[

{
"title":"",
"author":"",
"description":""
}

],


"documentation":[

{
"title":"",
"website":"",
"description":""
}

],


"practicePlatforms":[

{
"name":"",
"purpose":""
}

],


"certifications":[

{
"name":"",
"provider":"",
"difficulty":""
}

],


"projects":[

{
"title":"",
"difficulty":"",
"description":""
}

]


}



Rules:

- Recommend exactly 5 courses.
- Recommend exactly 5 YouTube channels.
- Recommend exactly 3 books.
- Recommend official documentation.
- Recommend exactly 5 practice platforms.
- Recommend exactly 5 certifications.
- Recommend exactly 5 projects.
- Use currently popular industry resources.
- Focus on practical job preparation.

`;



let result =
await generateAI(prompt);



console.log(
"Resources AI Response:",
result
);



result =
result
.replace(/```json/gi,"")
.replace(/```/g,"")
.trim();



/*
 Extract JSON if Groq adds text
*/

const start =
result.indexOf("{");


const end =
result.lastIndexOf("}");



if(start !== -1 && end !== -1){

result =
result.substring(
start,
end+1
);

}



let resources;



try{


resources =
JSON.parse(result);


}
catch(error){


console.log(
"Invalid JSON from Groq:"
);


console.log(result);



return res.status(500).json({

success:false,

message:"AI returned invalid JSON"

});


}




res.json({

success:true,

resources

});



}
catch(error){


console.error(
"Resources Error:",
error.message
);



res.status(500).json({

success:false,

message:"Resource generation failed"

});


}


});



export default router;