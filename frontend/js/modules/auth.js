// ==========================================
// CareerGPT AI
// frontend/js/modules/auth.js
// Authentication Module
// ==========================================

import { register, login } from "../api.js";


export function initAuthUI() {


    console.log("Auth Module Loaded 🚀");


    // ==========================
    // DOM ELEMENTS
    // ==========================

    const loginModal =
        document.getElementById("loginModal");

    const signupModal =
        document.getElementById("signupModal");


    const loginBtn =
        document.getElementById("loginBtn");


    const profileText =
        document.getElementById("profileText");


    const userMenu =
        document.getElementById("userMenu");


    const userName =
        document.getElementById("userName");


    const logoutBtn =
        document.getElementById("logoutBtn");


    const loginSubmit =
        document.getElementById("loginSubmit");


    const signupSubmit =
        document.getElementById("signupBtn");



    // ==========================
    // SAFETY CHECK
    // ==========================

    if(!loginModal){
        console.error("Login modal missing");
        return;
    }



    // ==========================
    // HELPERS
    // ==========================


    function getUser(){

        const user =
        localStorage.getItem("user");

        return user ? JSON.parse(user) : null;

    }



    function saveUser(data){

        localStorage.setItem(
            "token",
            data.token
        );


        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

    }



    function clearUser(){

        localStorage.removeItem("token");

        localStorage.removeItem("user");

    }



    function updateProfile(){


        const user = getUser();


        if(user){


            if(profileText)
            profileText.textContent =
            user.name;



            if(userName)
            userName.textContent =
            `Welcome, ${user.name}`;


        }

        else{


            if(profileText)
            profileText.textContent =
            "Login";


            if(userName)
            userName.textContent =
            "Welcome, Guest";


        }

    }




    function openModal(modal){

    if(modal){

        modal.classList.add("active");

    }

}

function closeModal(modal){

    if(modal){

        modal.classList.remove("active");

    }

}
    // ==========================
    // OPEN LOGIN MODAL
    // ==========================


    if (loginBtn) {

    console.log("Login button found:", loginBtn);

    loginBtn.addEventListener("click", () => {

        console.log("LOGIN BUTTON CLICKED");

        openModal(loginModal);

    });

}

    




    // ==========================
    // CLOSE BUTTONS
    // ==========================


    document
    .getElementById("closeLogin")
    ?.addEventListener(
        "click",
        ()=>{

            closeModal(loginModal);

        }
    );



    document
    .getElementById("closeSignup")
    ?.addEventListener(
        "click",
        ()=>{

            closeModal(signupModal);

        }
    );




    // ==========================
    // SWITCH LOGIN/SIGNUP
    // ==========================


    document
    .getElementById("openSignup")
    ?.addEventListener(
        "click",
        (e)=>{


            e.preventDefault();


            closeModal(loginModal);


            openModal(signupModal);


        }
    );



    document
    .getElementById("openLogin")
    ?.addEventListener(
        "click",
        (e)=>{


            e.preventDefault();


            closeModal(signupModal);


            openModal(loginModal);


        }
    );




    // ==========================
    // SIGNUP
    // ==========================


    signupSubmit?.addEventListener(
        "click",
        async()=>{


            const name =
            document
            .getElementById("signupName")
            .value
            .trim();



            const email =
            document
            .getElementById("signupEmail")
            .value
            .trim();



            const password =
            document
            .getElementById("signupPassword")
            .value
            .trim();



            if(!name || !email || !password){

                alert(
                "Please fill all fields"
                );

                return;

            }



            signupSubmit.disabled=true;

            signupSubmit.textContent=
            "Creating...";



            try{


                const result =
                await register({

                    name,
                    email,
                    password

                });



                console.log(
                "Signup Response:",
                result
                );



                if(result.success){


                    alert(
                    "Account created successfully"
                    );


                    closeModal(signupModal);


                    openModal(loginModal);


                }

                else{


                    alert(
                    result.message ||
                    "Signup failed"
                    );


                }



            }


            catch(error){


                console.error(error);


                alert(
                "Server error"
                );


            }


            finally{


                signupSubmit.disabled=false;


                signupSubmit.textContent=
                "Create Account";


            }



        }
    );





    // ==========================
    // LOGIN
    // ==========================


    loginSubmit?.addEventListener(
        "click",
        async()=>{


            console.log(
            "LOGIN BUTTON CLICKED"
            );



            const email =
            document
            .getElementById("loginEmail")
            .value
            .trim();



            const password =
            document
            .getElementById("loginPassword")
            .value
            .trim();



            if(!email || !password){


                alert(
                "Enter email and password"
                );


                return;

            }




            loginSubmit.disabled=true;


            loginSubmit.textContent=
            "Logging in...";




            try{


                const result =
                await login({

                    email,
                    password

                });



                console.log(
                "Login Response:",
                result
                );




                if(result.success){



                    saveUser(result);



                    closeModal(
                    loginModal
                    );



                    updateProfile();



                    alert(
                    "Login Successful 🎉"
                    );



                }


                else{


                    alert(
                    result.message ||
                    "Invalid credentials"
                    );


                }




            }


            catch(error){


                console.error(
                "Login Error:",
                error
                );


                alert(
                "Unable to connect server"
                );


            }



            finally{


                loginSubmit.disabled=false;


                loginSubmit.textContent=
                "Login";


            }



        }
    );





    // ==========================
    // LOGOUT
    // ==========================


    logoutBtn?.addEventListener(
        "click",
        ()=>{


            clearUser();


            userMenu?.classList.add(
                "hidden"
            );


            updateProfile();


        }
    );





    // ==========================
    // CLICK OUTSIDE MODAL
    // ==========================


    window.addEventListener(
        "click",
        (e)=>{


            if(e.target===loginModal){

                closeModal(loginModal);

            }



            if(e.target===signupModal){

                closeModal(signupModal);

            }



        }
    );





    updateProfile();


    console.log(
    "Authentication Ready ✅"
    );


}