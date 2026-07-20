export function initNavigation() {

    const pages = document.querySelectorAll(".page");

    const menu = document.querySelectorAll(".sidebar li");

    const map = {
        navChat: "chatPage",
        navResume: "resumePage",
        navATS: "atsPage", 
        navCover: "coverPage",
        navInterview: "interviewPage",
        navRoadmap: "roadmapPage",
        navResources: "resourcesPage",
        navSkillGap: "skillGapPage"
    };

    menu.forEach(item => {

        item.addEventListener("click", () => {

            menu.forEach(i => i.classList.remove("active"));

            item.classList.add("active");

            pages.forEach(page => page.classList.remove("active"));

            const pageId = map[item.id];

            if (pageId) {

                document.getElementById(pageId).classList.add("active");

            }

        });

    });

}