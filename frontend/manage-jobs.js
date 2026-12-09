
function editJob(jobTitle) {
    alert("Edit functionality for " + jobTitle +
          " will be connected to the backend later.");
}

function toggleJobStatus(button) {
    const row = button.closest("tr");
    const statusBadge = row.querySelector("td:nth-child(5) span");

    if (statusBadge.textContent.trim() === "Active") {
        statusBadge.textContent = "Closed";
        statusBadge.className = "badge bg-secondary";
        button.textContent = "Reopen";
    } else {
        statusBadge.textContent = "Active";
        statusBadge.className = "badge bg-success";
        button.textContent = "Close";
    }

    document.getElementById("jobMessage").textContent =
        "Job status changed on this page.";
}

function deleteJob(button) {
    const confirmDelete = confirm("Are you sure you want to delete this job?");

    if (confirmDelete) {
        button.closest("tr").remove();

        document.getElementById("jobMessage").textContent =
            "Job removed from this page.";
    }
}
