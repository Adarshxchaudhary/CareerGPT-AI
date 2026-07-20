import { generateRoadmap } from "../api.js";


export function initRoadmap(){

    const btn =
    document.getElementById("generateRoadmap");


    const result =
    document.getElementById("roadmapResult");


    if(!btn) return;



    btn.addEventListener(
    "click",
    async()=>{


        const goal =
        document.getElementById("careerGoal")
        .value.trim();


        const level =
        document.getElementById("experienceLevel")
        .value;



        if(!goal){

            alert("Enter career goal");

            return;
        }



        result.innerHTML =
        "<p>Generating AI roadmap...</p>";



        try{


            const data =
            await generateRoadmap(
                goal,
                level
            );


            const roadmap =
            data.roadmap;



            result.innerHTML = `


            <div class="roadmap-header">

                <h2>
                ${roadmap.title}
                </h2>


                <p>
                ${roadmap.overview}
                </p>

            </div>



            <div class="timeline">


            ${
                roadmap.months.map(month=>`


                <div class="month-card">


                    <h2>
                    Month ${month.month}
                    </h2>


                    <h3>
                    ${month.title}
                    </h3>


                    <p>
                    ${month.goal}
                    </p>



                    <h4>
                    Skills
                    </h4>


                    <div class="tags">

                    ${
                    month.skills.map(skill=>`

                    <span>
                    ${skill.name}
                    (${skill.priority})
                    </span>

                    `).join("")
                    }

                    </div>



                    <h4>
                    Projects
                    </h4>


                    ${
                    month.projects.map(project=>`

                    <div class="project">

                    <b>
                    ${project.title}
                    </b>

                    <p>
                    Difficulty:
                    ${project.difficulty}
                    </p>

                    <p>
                    Duration:
                    ${project.duration}
                    </p>

                    </div>


                    `).join("")
                    }



                    <h4>
                    Resources
                    </h4>


                    <ul>

                    ${
                    month.resources.map(resource=>`

                    <li>
                    ${resource.title}
                    (${resource.type})
                    </li>

                    `).join("")
                    }

                    </ul>


                </div>


                `).join("")
            }


            </div>



            <div class="extra-section">


            <h2>
            Certifications
            </h2>


            <ul>

            ${
            roadmap.certifications.map(cert=>`

            <li>
            ${cert.title}
            </li>

            `).join("")
            }

            </ul>



            <h2>
            Job Preparation
            </h2>


            <ul>

            ${
            roadmap.jobPreparation.map(job=>`

            <li>
            ${job.title}
            </li>

            `).join("")
            }

            </ul>


            </div>

            `;



        }
        catch(error){

            console.error(error);

            result.innerHTML =
            `
            <p style="color:red">
            Failed to generate roadmap
            </p>
            `;

        }


    });


}