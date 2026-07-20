import { analyzeATS } from "../api.js";

export function initATS({
    atsUpload,
    showTyping,
    hideTyping
}) {

    console.log("ATS Module Loaded");

    const atsBtn = document.getElementById("atsUploadBtn");
    const result = document.getElementById("atsResult");

    if (!atsBtn || !atsUpload || !result) {

        console.error("ATS elements missing");

        return;

    }

    // ==========================
    // ATS Upload Button
    // ==========================

    atsBtn.addEventListener("click", (e) => {

        e.preventDefault();

        atsUpload.value = "";

        atsUpload.click();

    });

    // ==========================
    // File Selected
    // ==========================

    atsUpload.addEventListener("change", async () => {

        if (!atsUpload.files.length) return;

        const file = atsUpload.files[0];

        result.innerHTML = `
            <div class="loading">
                🤖 Checking ATS Compatibility...
            </div>
        `;

        if (showTyping) showTyping();

        try {

            const response = await analyzeATS(file);

            if (!response.success) {

                throw new Error(
                    response.message || "ATS Analysis Failed"
                );

            }

            const a = response.analysis;

            result.innerHTML = `

            <div class="resume-analysis-card">

                <div class="ats-box">

                    <h2>ATS Score</h2>

                    <div class="ats-score">

                        ${a.atsScore}/100

                    </div>

                    <div class="ats-progress">

                        <div style="width:${a.atsScore}%"></div>

                    </div>

                </div>

                <h3>✅ ATS Compatibility</h3>

                <p>${a.atsCompatibility}</p>

                <h3>📄 Resume Formatting</h3>

                <p>${a.formatting}</p>

                <h3>🔑 Missing Keywords</h3>

                <ul>

                    ${createList(a.missingKeywords)}

                </ul>

                <h3>🛠 Missing Skills</h3>

                <ul>

                    ${createList(a.missingSkills)}

                </ul>

                <h3>💻 Missing Technologies</h3>

                <ul>

                    ${createList(a.missingTechnologies)}

                </ul>

                <h3>💡 ATS Improvements</h3>

                <ul>

                    ${createList(a.improvements)}

                </ul>

            </div>

            `;

        }

        catch (err) {

            console.error(err);

            result.innerHTML = `

                <div class="error-card">

                    <h3>❌ ATS Analysis Failed</h3>

                    <p>${err.message}</p>

                </div>

            `;

        }

        finally {

            if (hideTyping) hideTyping();

        }

    });

}

function createList(items) {

    if (!items || items.length === 0) {

        return "<li>No data available</li>";

    }

    return items.map(item => `<li>${item}</li>`).join("");

}