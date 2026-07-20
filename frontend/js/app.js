/* ==========================================
   CareerGPT AI
   frontend/js/app.js
   Part 1
========================================== */
window.addEventListener("error", (e) => {
    console.error("GLOBAL ERROR:", e.error);
});

window.addEventListener("unhandledrejection", (e) => {
    console.error("PROMISE ERROR:", e.reason);
});

// ==========================
// DOM Elements
// ==========================
console.log("APP STARTED");

import { initInterview } from "./modules/interview.js";
import { initCoverLetter } from "./modules/coverletter.js";
import { initRoadmap } from "./modules/roadmap.js";
import { initResources } from "./modules/resources.js";

import { initSkillGap } from "./modules/skillgap.js";

import { initAuthUI } from "./modules/auth.js";

import { initNavigation } from "./modules/navigation.js";
import { initResume } from "./modules/resume.js";
import { initATS } from "./modules/ats.js";
import { chatStream } from "./api.js";

console.log("Modules Loaded");

const messages = document.getElementById("messages");

const promptInput = document.getElementById("prompt");

const sendBtn = document.getElementById("sendBtn");

const uploadBtn = document.getElementById("uploadBtn");

const resumeUpload = document.getElementById("resumeUpload");

const typing = document.getElementById("typing");

const themeBtn = document.getElementById("themeBtn");

const suggestions = document.querySelectorAll(".suggestion");

// ==========================
// API
// ==========================



// ==========================
// Theme
// ==========================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("light")){

        icon.className = "fa-solid fa-sun";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i> Light Mode';

    }

    else{

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i> Dark Mode';

    }

});

// ==========================
// Auto Scroll
// ==========================

function scrollBottom(){

    messages.scrollTop = messages.scrollHeight;

}

// ==========================
// Typing
// ==========================

function showTyping(){

    typing.style.display = "flex";

    scrollBottom();

}

function hideTyping(){

    typing.style.display = "none";

}

// ==========================
// Create Message
// ==========================

function createMessage(text, sender){

    const wrapper = document.createElement("div");

    wrapper.className = `message ${sender}`;

    const avatar = document.createElement("div");

    avatar.className = "avatar";

    avatar.innerHTML =
        sender === "user"

        ? '<i class="fa-solid fa-user"></i>'

        : '<i class="fa-solid fa-robot"></i>';

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    bubble.innerHTML = text;

    wrapper.appendChild(avatar);

    wrapper.appendChild(bubble);

    messages.appendChild(wrapper);

    scrollBottom();

    return bubble;

}

// ==========================
// Suggestions
// ==========================

suggestions.forEach(button=>{

    button.addEventListener("click",()=>{

        promptInput.value = button.innerText;

        sendMessage();

    });

});


// ==========================
// Enter Key
// ==========================

promptInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        sendMessage();

    }

});

// ==========================
// Send Button
// ==========================

sendBtn.addEventListener("click",sendMessage);
/* ==========================================
   CareerGPT AI
   frontend/js/app.js
   Part 2
   Chat API + Streaming
========================================== */

// Prevent multiple requests
let isGenerating = false;

// ==========================
// Send Message
// ==========================

async function sendMessage() {

    if (isGenerating) return;

    const prompt = promptInput.value.trim();

    if (!prompt) return;

    isGenerating = true;

    // Show user message
    createMessage(prompt, "user");

    promptInput.value = "";

    // Placeholder AI message
    const aiBubble = createMessage("", "ai");

    showTyping();

    try {

        const response = await chatStream(prompt);

        if (!response.ok) {

    const text = await response.text();

    console.error(text);

    throw new Error(text || "Server Error");

}

        // ==========================
        // Streaming Response
        // ==========================

        const reader = response.body.getReader();

        const decoder = new TextDecoder();

        let result = "";

        while (true) {

            const { done, value } = await reader.read();

            if (done) break;

            result += decoder.decode(value, {

                stream: true

            });

            aiBubble.innerHTML = formatMarkdown(result);

            scrollBottom();

        }

    }

    catch (error) {

        console.error(error);

        aiBubble.innerHTML =

            `<span style="color:#ef4444;">
            Unable to contact the AI server.
            </span>`;

    }

    finally {

        hideTyping();

        isGenerating = false;

        scrollBottom();

    }

}

// ==========================
// Basic Markdown Formatter
// ==========================

function formatMarkdown(text) {

    return text

        .replace(/\n/g, "<br>")

        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")

        .replace(/\*(.*?)\*/g, "<em>$1</em>")

        .replace(/`(.*?)`/g, "<code>$1</code>");

}

// ==========================
// Clear Chat
// ==========================

function clearChat() {

    messages.innerHTML = "";

    createMessage(

        "Hello 👋 I'm CareerGPT AI. How can I help your career today?",

        "ai"

    );

}

// ==========================
// New Chat Button
// ==========================

const newChatBtn = document.querySelector(".new-chat");

if (newChatBtn) {

    newChatBtn.addEventListener("click", clearChat);

}

// ==========================
// Welcome Message
// ==========================

scrollBottom();

console.log("CareerGPT Frontend Ready 🚀");

// ==========================
// Initialize Resume Module
// ==========================

const atsUpload = document.getElementById("atsUpload");

initResume({

    uploadBtn,

    resumeUpload,

    showTyping,

    hideTyping

});

initATS({

    atsUpload,

    showTyping,

    hideTyping

});


initNavigation();

initInterview();

initCoverLetter();

initRoadmap();

initResources();

initSkillGap();

initAuthUI();

console.log("Initialization Started");