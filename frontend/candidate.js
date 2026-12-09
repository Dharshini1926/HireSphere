
function uploadResume() {

    const resumeInput = document.getElementById("resume");
    const message = document.getElementById("resumeMessage");

    if (resumeInput.files.length === 0) {
        message.textContent = "Please select a resume first.";
        message.className = "text-danger mt-2";
        return;
    }

    const file = resumeInput.files[0];

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Please upload a PDF or Word document.";
        message.className = "text-danger mt-2";
        return;
    }

    message.textContent = "Resume selected successfully! Backend upload integration is pending.";
    message.className = "text-success mt-2";
}
