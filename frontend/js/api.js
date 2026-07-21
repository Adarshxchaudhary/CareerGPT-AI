//const BASE_URL = "http://100.27.217.16:3000/api";
const BASE_URL = "/api";

/* =====================================
   Generic API Request
===================================== */

async function apiRequest(endpoint, options = {}) {

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            ...getAuthHeaders(),
            ...(options.headers || {})
        }
    });

    if (!response.ok) {

        let error = "Something went wrong";

        try {

            const data = await response.json();

            error = data.message || error;

        } catch {}

        throw new Error(error);

    }

     return await response.json();

}

/* =====================================
   Chat
===================================== */

export async function chatStream(message) {

    const response = await fetch(`${BASE_URL}/chat`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders()
        },

        body: JSON.stringify({
            message
        })

    });

    return response;

}

/* =====================================
   Resume
===================================== */

export async function analyzeResume(file) {

    console.log("API STEP 1");

    const form = new FormData();
    form.append("resume", file);

    console.log("API STEP 2");

    const response = await fetch(`${BASE_URL}/resume`, {
        method: "POST",
        body: form
    });

    console.log("API STEP 3");

    const text = await response.text();

    console.log("API STEP 4");

    console.log(text);

    return JSON.parse(text);

}
/* =====================================
   Interview
===================================== */

export async function generateInterview(
    role,
    level
){

return await apiRequest(
"/interview",
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
role,
level
})

}

);

}

/* =====================================
   Cover Letter
===================================== */

export async function generateCoverLetter(data){

    return await apiRequest(
        "/coverletter",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)

        }
    );

}
/* =====================================
   Roadmap
===================================== */

export async function generateRoadmap(
    goal,
    level
){

    return await apiRequest(
        "/roadmap",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                goal,
                level

            })

        }
    );

}

/* =====================================
   Learning Resources
===================================== */

export async function generateResources(role,level){


return await apiRequest(

"/resources",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

role,
level

})

}

);


}

/* =====================================
   Skill Gap
===================================== */

export async function generateSkillGap(
    currentSkills,
    targetRole
){

    return await apiRequest(
        "/skillgap",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                currentSkills,
                targetRole

            })

        }
    );

}
/* =====================================
   Authentication
===================================== */

export async function register(user){

   return await apiRequest("/auth/register", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(user)

});
}

    

export async function login(user){

    const data = await apiRequest("/auth/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(user)

    });

    if(data.token){

        localStorage.setItem("token", data.token);

    }

    return data;

}

/* =====================================
   Logout
===================================== */

export function logout(){

    localStorage.removeItem("token");

}

/* =====================================
   Auth Header
===================================== */

export function getAuthHeaders(){

    const token = localStorage.getItem("token");

    return token
        ? {
            Authorization:`Bearer ${token}`
        }
        : {};

}


/* =====================================
   ATS Checker
===================================== */

export async function analyzeATS(file) {

    const form = new FormData();

    form.append("resume", file);

    const response = await fetch(`${BASE_URL}/ats`, {

        method: "POST",

        body: form

    });

    if (!response.ok) {

        throw new Error("ATS Analysis Failed");

    }

    return await response.json();

}