import { generateResources } from "../api.js";


export function initResources() {


    const btn =
    document.getElementById("generateResources");


    const result =
    document.getElementById("resourcesResult");



    if(!btn || !result) return;



    btn.addEventListener(
    "click",
    async()=>{


        const role =
        document.getElementById("resourceRole")
        .value.trim()
        ||
        "Generative AI Engineer";



        const level =
        document.getElementById("resourceLevel")
        .value
        ||
        "Beginner";



        result.innerHTML =
        "<p>Loading learning resources...</p>";



        try{


            const response =
            await generateResources(
                role,
                level
            );



            console.log(
                "Resources Response:",
                response
            );



            if(!response.success){

                throw new Error(
                    "Resource generation failed"
                );

            }



            result.innerHTML =
            renderResources(
                response.resources
            );



        }
        catch(error){


            console.error(error);


            result.innerHTML =
            `

            <p style="color:red">
            Server Error.
            </p>

            `;


        }



    });



}




function renderList(title,items,template){


    if(!items || items.length===0)
        return "";



    return `

    <div class="resource-card">


        <h3>
        ${title}
        </h3>


        ${

        items.map(template).join("")

        }


    </div>

    `;


}




function renderResources(resources){


return `


<div class="resources-container">


<h2>
${resources.role} Learning Resources
</h2>


<p>
Level:
${resources.level}
</p>



${renderList(

"📚 Courses",

resources.courses,

(course)=>`

<div class="resource-item">

<h4>
${course.title}
</h4>

<p>
<b>Provider:</b>
${course.provider}
</p>

<p>
<b>Level:</b>
${course.level}
</p>

<p>
${course.description}
</p>

</div>

`

)}





${renderList(

"📺 YouTube Channels",

resources.youtube,

(item)=>`

<div class="resource-item">

<h4>
${item.channel}
</h4>

<p>
${item.topic}
</p>

</div>

`

)}





${renderList(

"📖 Books",

resources.books,

(book)=>`

<div class="resource-item">

<h4>
${book.title}
</h4>

<p>
${book.author}
</p>

<p>
${book.description}
</p>

</div>

`

)}





${renderList(

"🌐 Documentation",

resources.documentation,

(doc)=>`

<div class="resource-item">

<h4>
${doc.title}
</h4>

<p>
${doc.website}
</p>

<p>
${doc.description}
</p>

</div>

`

)}





${renderList(

"🏆 Certifications",

resources.certifications,

(cert)=>`

<div class="resource-item">

<h4>
${cert.name}
</h4>

<p>
${cert.provider}
</p>

<p>
Difficulty:
${cert.difficulty}
</p>

</div>

`

)}





${renderList(

"🛠️ Projects",

resources.projects,

(project)=>`

<div class="resource-item">

<h4>
${project.title}
</h4>

<p>
Difficulty:
${project.difficulty}
</p>

<p>
${project.description}
</p>

</div>

`

)}





${renderList(

"⚡ Practice Platforms",

resources.practicePlatforms,

(platform)=>`

<div class="resource-item">

<h4>
${platform.name}
</h4>

<p>
${platform.purpose}
</p>

</div>

`

)}



</div>


`;

}