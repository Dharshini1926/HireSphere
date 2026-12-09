
const jobs = {
    java: {
        title: "Java Developer",
        company: "ABC Technologies",
        location: "Chennai",
        type: "Full Time",
        salary: "₹3–5 LPA",
        description: "Develop and maintain web applications using Java and Spring Boot.",
        skills: "Java, Spring Boot, MySQL, REST API",
        qualification: "B.E / B.Tech or related degree",
        experience: "Fresher"
    },

    frontend: {
        title: "Frontend Developer",
        company: "XYZ Solutions",
        location: "Bangalore",
        type: "Full Time",
        salary: "₹3–4 LPA",
        description: "Develop responsive and user-friendly websites.",
        skills: "HTML, CSS, JavaScript, Bootstrap",
        qualification: "B.E / B.Tech or related degree",
        experience: "Fresher"
    },

    python: {
        title: "Python Developer Intern",
        company: "Tech Solutions",
        location: "Remote",
        type: "Internship",
        salary: "Stipend as per company policy",
        description: "Work on Python-based applications and projects.",
        skills: "Python, SQL",
        qualification: "Any relevant degree",
        experience: "Fresher"
    }
};

const params = new URLSearchParams(window.location.search);
const jobId = params.get("job");

const job = jobs[jobId];

if (job) {
    document.getElementById("jobTitle").textContent = job.title;
    document.getElementById("companyName").textContent = job.company;
    document.getElementById("location").textContent = "Location: " + job.location;
    document.getElementById("jobType").textContent = "Job Type: " + job.type;
    document.getElementById("salary").textContent = "Salary: " + job.salary;
    document.getElementById("description").textContent = job.description;
    document.getElementById("skills").textContent = job.skills;
    document.getElementById("qualification").textContent = job.qualification;
    document.getElementById("experience").textContent = job.experience;
} else {
    document.getElementById("jobTitle").textContent = "Job Not Found";
}
