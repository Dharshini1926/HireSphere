
function removeSavedJob(button) {
    const jobCard = button.closest(".saved-job");

    if (jobCard) {
        jobCard.remove();
    }

    checkSavedJobs();
}

function checkSavedJobs() {
    const savedJobs = document.querySelectorAll(".saved-job");
    const emptyMessage = document.getElementById("emptyMessage");

    if (savedJobs.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

checkSavedJobs();
