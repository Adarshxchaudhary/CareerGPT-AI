import { generateCoverLetter } from "../api.js";

export function initCoverLetter() {

    const btn = document.getElementById("generateCover");
    const result = document.getElementById("coverResult");
    const jobDescription = document.getElementById("jobDescription");

    if (!btn || !result || !jobDescription) return;

    btn.addEventListener("click", async () => {

        const description = jobDescription.value.trim();

        if (!description) {

            result.innerHTML = `
                <div class="error">
                    Please paste the Job Description.
                </div>
            `;

            return;

        }

        btn.disabled = true;

        result.innerHTML = `
            <div class="loading">
                <i class="fa-solid fa-spinner fa-spin"></i>
                Generating Cover Letter...
            </div>
        `;

        try {

            const response = await generateCoverLetter({
                jobDescription: description
            });

            if (!response.success) {
                throw new Error(response.message);
            }

            const cover = response.coverLetter;

            result.innerHTML = `

            <div class="cover-letter">

                <h2>
                    <i class="fa-solid fa-file-lines"></i>
                    AI Generated Cover Letter
                </h2>

                <hr>

                <p>${cover.replace(/\n/g,"<br>")}</p>

                <br>

                <button
                    id="copyCover"
                    class="primary-btn"
                >
                    <i class="fa-solid fa-copy"></i>
                    Copy
                </button>

            </div>

            `;

            document
            .getElementById("copyCover")
            .onclick = () => {

                navigator.clipboard.writeText(cover);

                alert("Copied!");

            };

        }

        catch(error){

            console.error(error);

            result.innerHTML = `
                <div class="error">
                    ${error.message}
                </div>
            `;

        }

        finally{

            btn.disabled = false;

        }

    });

}