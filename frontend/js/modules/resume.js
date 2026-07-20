import { analyzeResume } from "../api.js";

export function initResume({
    uploadBtn,
    resumeUpload,
    showTyping,
    hideTyping
}) {

    console.log("Resume Module Loaded");

    const resumeBtn = document.getElementById("resumePageBtn");
    const result = document.getElementById("resumeResult");

    if (!resumeBtn || !resumeUpload || !result) {
        console.error("Resume elements missing");
        return;
    }

    // Chat upload button
    if (uploadBtn) {
        uploadBtn.addEventListener("click", () => {
            resumeUpload.value = "";
            resumeUpload.click();
        });
    }

    // Resume Analyzer button
    resumeBtn.addEventListener("click", (e) => {

        e.preventDefault();

        resumeUpload.value = "";

        resumeUpload.click();

    });

    // File selected
    resumeUpload.addEventListener("change", async () => {

        if (!resumeUpload.files.length) return;

        const file = resumeUpload.files[0];

        result.innerHTML = `
            <div class="loading">
                🤖 AI is analyzing your resume...
            </div>
        `;

        if (showTyping) showTyping();

        try {

            const response = await analyzeResume(file);

            if (!response.success) {
                throw new Error(response.message);
            }

            const a = response.analysis;

            result.innerHTML = `

            <div class="resume-analysis-card">

                <h2>Professional Resume Analysis</h2>

                <h3>📌 Summary</h3>

                <p>${a.summary}</p>

                <h3>✅ Strengths</h3>

                <ul>
                    ${list(a.strengths)}
                </ul>

                <h3>⚠ Weaknesses</h3>

                <ul>
                    ${list(a.weaknesses)}
                </ul>

                <h3>💡 Recommendations</h3>

                <ul>
                    ${list(a.recommendations)}
                </ul>

            </div>

            `;

        }

        catch(err){

            console.error(err);

            result.innerHTML=`
                <div class="error-card">
                    <h3>Resume Analysis Failed</h3>
                    <p>${err.message}</p>
                </div>
            `;

        }

        finally{

            if(hideTyping) hideTyping();

        }

    });

}

function list(arr){

    if(!arr || arr.length===0){

        return "<li>No data available</li>";

    }

    return arr.map(i=>`<li>${i}</li>`).join("");

}