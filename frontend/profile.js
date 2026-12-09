
document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const profile = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        qualification: document.getElementById("qualification").value,
        college: document.getElementById("college").value,
        graduationYear: document.getElementById("graduationYear").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("experience").value,
        about: document.getElementById("about").value
    };

    console.log("Profile Details:", profile);

    document.getElementById("profileMessage").textContent =
        "Profile updated successfully! Backend integration is pending.";

    document.getElementById("profileMessage").className =
        "mt-3 text-center text-success";
});
