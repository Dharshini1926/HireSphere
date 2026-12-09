
function updateStatus(button, newStatus) {

    const row = button.closest("tr");
    const statusBadge = row.querySelector("td:nth-child(6) span");

    statusBadge.textContent = newStatus;

    if (newStatus === "Shortlisted") {
        statusBadge.className = "badge bg-success";
    } else {
        statusBadge.className = "badge bg-danger";
    }

    document.getElementById("applicantMessage").textContent =
        "Application status updated to " + newStatus + " on this page.";
}

function viewResume(candidateName) {

    alert("Resume viewing for " + candidateName +
          " will be connected to the backend later.");

}
