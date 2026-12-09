
const roleSelect = document.getElementById("role");

if (roleSelect) {
    roleSelect.addEventListener("change", function () {

        const candidateFields =
            document.getElementById("candidateFields");

        const recruiterFields =
            document.getElementById("recruiterFields");

        candidateFields.hidden = this.value !== "CANDIDATE";
        recruiterFields.hidden = this.value !== "RECRUITER";

        // Enable only the fields belonging to the selected role
        candidateFields.querySelectorAll("input, select")
            .forEach(field => {
                field.required = this.value === "CANDIDATE";
            });

        recruiterFields.querySelectorAll("input, select")
            .forEach(field => {
                field.required = this.value === "RECRUITER";
            });
    });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration form validated successfully!");

    });
}
