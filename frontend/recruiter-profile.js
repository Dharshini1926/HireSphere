
document.getElementById("companyProfileForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const company = {
            companyName: document.getElementById("companyName").value,
            companyEmail: document.getElementById("companyEmail").value,
            website: document.getElementById("website").value,
            location: document.getElementById("location").value,
            industry: document.getElementById("industry").value,
            description: document.getElementById("description").value
        };

        console.log("Company Profile:", company);

        const message = document.getElementById("profileMessage");

        message.textContent =
            "Company profile updated successfully! Backend integration is pending.";

        message.className = "text-center mt-3 text-success";
    });
