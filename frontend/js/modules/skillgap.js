import { generateSkillGap } from "../api.js";

export function initSkillGap() {


    const btn =
    document.getElementById("analyzeSkills");


    const result =
    document.getElementById("skillGapResult");


    if (!btn) return;



    btn.addEventListener("click", async () => {


        const currentSkills =
        document.getElementById("currentSkills")
        .value.trim();


        const targetRole =
        document.getElementById("targetRole")
        .value.trim();



        if (!currentSkills || !targetRole) {


            alert(
                "Please enter your skills and target role."
            );

            return;

        }



        result.innerHTML =
        "<p>Analyzing skill gap with AI...</p>";



        try {


            const data =
            await generateSkillGap(
                currentSkills,
                targetRole
            );
            console.log("Skill Gap Response:", data);



            const analysis = data.analysis || data.data?.analysis;


            result.innerHTML = `


            <div class="skill-card">


                <h2>
                    Readiness Score:
                    ${analysis.readinessScore}%
                </h2>


                <p>
                    ${analysis.summary}
                </p>



                <h3>
                    Matched Skills
                </h3>

                <ul>

                    ${
                        analysis.matchedSkills
                        .map(
                        skill =>
                        `<li>${skill}</li>`
                        )
                        .join("")
                    }

                </ul>




                <h3>
                    Missing Skills
                </h3>


                <ul>

                    ${
                        analysis.missingSkills
                        .map(
                        skill =>
                        `<li>${skill}</li>`
                        )
                        .join("")
                    }

                </ul>




                <h3>
                    Learning Plan
                </h3>



                <div>


                ${
                    analysis.learningPlan
                    .map(item => `


                    <div class="learning-item">


                        <h4>
                            ${item.skill}
                        </h4>


                        <p>
                            Resource:
                            ${item.resource}
                        </p>


                        <p>
                            Duration:
                            ${item.duration}
                        </p>


                    </div>


                    `)
                    .join("")
                }


                </div>



            </div>


            `;



        } catch (err) {


            console.error(err);


            result.innerHTML =
            `
            <p style="color:red">
            Failed to analyze skills.
            </p>
            `;


        }


    });


}