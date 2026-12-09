
document.getElementById("jobForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const job = {
        jobTitle: document.getElementById("jobTitle").value,
        companyName: document.getElementById("companyName").value,
        location: document.getElementById("location").value,
        jobType: document.getElementById("jobType").value,
        salary: document.getElementById("salary").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("experience").value,
        qualification: document.getElementById("qualification").value,
        description: document.getElementById("description").value,
        deadline: document.getElementById("deadline").value
    };

    console.log("New Job Details:", job);

    document.getElementById("jobMessage").textContent =
        "Job details submitted successfully! Backend integration is pending.";

    document.getElementById("jobMessage").className =
        "text-center mt-3 text-success";
});
