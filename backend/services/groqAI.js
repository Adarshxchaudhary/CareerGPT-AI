import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();


const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});


// ===============================
// Streaming Chat
// ===============================

export async function streamChat(message, onChunk) {

    try {

        const stream = await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "system",
                    content:
                    "You are CareerGPT, an expert AI career assistant helping students with resumes, jobs, interviews and skills."
                },
                {
                    role: "user",
                    content: message
                }
            ],

            temperature: 0.7,

            stream: true

        });


        for await (const chunk of stream) {

            const text =
            chunk.choices[0]?.delta?.content;


            if(text){
                onChunk(text);
            }

        }


    } catch(error){

        console.error("Groq Streaming Error:");
        console.error(error.message);

        throw error;

    }

}





// ===============================
// Resume ATS Analyzer
// ===============================

export async function analyzeResume(text) {


const prompt = `

Analyze the following resume like an ATS recruiter.

Score the resume out of 100.

Evaluate

- ATS compatibility
- Formatting
- Technical skills
- Soft skills
- Projects
- Experience
- Education
- Keywords
- Missing technologies
- Suggestions

Return ONLY valid JSON.

{
  "atsScore":85,
  "summary":"",
  "strengths":[],
  "missingSkills":[],
  "improvements":[]
}
Resume:

${text}

`;



try {


const response =
await groq.chat.completions.create({

    model:"llama-3.3-70b-versatile",

    messages:[
        {
            role:"system",
            content:
            "You are an expert ATS resume analyzer."
        },
        {
            role:"user",
            content:prompt
        }
    ],

    temperature:0.3

});



let output =
response.choices[0].message.content.trim();



output = output
.replace(/```json/g,"")
.replace(/```/g,"")
.trim();



try{

    return JSON.parse(output);

}

catch(err){

    console.error(
        "Groq returned invalid JSON:"
    );

    console.log(output);


    return {

        atsScore:0,

        summary:output,

        strengths:[],

        missingSkills:[],

        improvements:[]

    };

}



}

catch(error){

console.error(
"Resume Analysis Error:",
error.message
);


throw error;


}



}





// ===============================
// General AI Generator
// ===============================


export async function generateAI(prompt){


let attempts = 3;



while(attempts > 0){


try{


const response =
await groq.chat.completions.create({


model:"llama-3.3-70b-versatile",


messages:[

{
role:"system",

content:
"You are CareerGPT AI assistant."
},

{
role:"user",

content:prompt
}

],


temperature:0.2


});



return response
.choices[0]
.message
.content;



}


catch(error){


console.log(
"Groq failed. Remaining attempts:",
attempts
);



attempts--;



if(attempts===0){

throw error;

}



await new Promise(
resolve=>setTimeout(resolve,3000)
);


}


}



}