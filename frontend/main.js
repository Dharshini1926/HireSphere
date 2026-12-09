
function searchJobs() {
    const keyword = document.getElementById("keyword").value.trim();
    const location = document.getElementById("location").value.trim();

    if (keyword === "" && location === "") {
        alert("Please enter a job title or location.");
        return;
    }

    const params = new URLSearchParams({
        keyword: keyword,
        location: location
    });

    window.location.href = "jobs.html?" + params.toString();
}
