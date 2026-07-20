import { generateInterview } from "../api.js";


export function initInterview() {


    const btn =
    document.getElementById("generateInterview");


    const result =
    document.getElementById("interviewResult");


    if (!btn || !result) return;



    btn.addEventListener("click", async()=>{


        const role =
        document.getElementById("jobRole")?.value.trim()
        || "Software Engineer";


        const level =
        document.getElementById("experienceLevel")?.value
        || "Fresher";



        btn.disabled = true;



        result.innerHTML = `

        <div class="loading">

        <i class="fa-solid fa-spinner fa-spin"></i>

        Generating Interview Questions...

        </div>

        `;



        try{


            const data =
            await generateInterview(
                role,
                level
            );



            console.log(
                "Interview Response:",
                data
            );



            if(!data.success){

                throw new Error(
                    "Generation failed"
                );

            }



            result.innerHTML = `

            <div class="interview-output">

            ${formatInterview(data.interview)}

            </div>

            `;



        }
        catch(err){


            console.error(err);



            result.innerHTML = `

            <div class="error">

            Failed to generate interview questions.

            </div>

            `;


        }
        finally{


            btn.disabled=false;


        }



    });


}




function formatInterview(interview){



return `



<h2>
Technical Questions
</h2>


${
interview.technicalQuestions
.map((q,index)=>`

<div class="question-card">


<h3>
${index+1}. ${q.question}
</h3>


<p>
<b>Difficulty:</b>
${q.difficulty}
</p>


<h4>
Ideal Answer
</h4>


<p>
${q.answer}
</p>


</div>


`)
.join("")
}



<h2>
HR Questions
</h2>


${
interview.hrQuestions
.map((q,index)=>`

<div class="question-card">


<h3>
${index+1}. ${q.question}
</h3>


<h4>
Ideal Answer
</h4>


<p>
${q.answer}
</p>


</div>


`)
.join("")
}




<h2>
Behavioral Questions
</h2>


${
interview.behavioralQuestions
.map((q,index)=>`

<div class="question-card">


<h3>
${index+1}. ${q.question}
</h3>


<h4>
Ideal Answer
</h4>


<p>
${q.answer}
</p>


</div>


`)
.join("")
}



`;

}