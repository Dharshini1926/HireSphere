
function searchJobs() {

    const keyword = document.getElementById("keyword")
        .value.trim().toLowerCase();

    const location = document.getElementById("location")
        .value.trim().toLowerCase();

    const category = document.getElementById("category").value;

    const jobType = document.getElementById("jobType").value;

    const jobCards = document.querySelectorAll(".job-card");

    jobCards.forEach(card => {

        const content = card.innerText.toLowerCase();

        const matchesKeyword =
            !keyword || content.includes(keyword);

        const matchesLocation =
            !location || content.includes(location);

        const matchesCategory =
            !category || content.includes(category.toLowerCase());

        const matchesJobType =
            !jobType || content.includes(jobType.toLowerCase());

        card.style.display =
            matchesKeyword && matchesLocation &&
            matchesCategory && matchesJobType
                ? "block"
                : "none";

    });
}

// Read search details passed from the home page
const params = new URLSearchParams(window.location.search);

document.getElementById("keyword").value =
    params.get("keyword") || "";

document.getElementById("location").value =
    params.get("location") || "";

window.location.href =
    "jobs.html?keyword=" + encodeURIComponent(keyword) +
    "&location=" + encodeURIComponent(location);