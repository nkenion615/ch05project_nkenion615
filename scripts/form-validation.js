// Najee Kenion - 09/18/2025

// <p>Function that checks if required fields are empty. Updates the "missing-count" span.</p>
function checkMissing() {
    let requiredFields = document.querySelectorAll(".required");
    let missing = 0;

    requiredFields.forEach(function(field) {
        if (field.value.trim() === "") {
            missing++;
        }
    });

    let message = "";
    if (missing > 0) {
        message = "You still have " + missing + " required fields missing.";
    }
    document.getElementById("missing-count").textContent = message;

    return missing === 0;
}

// <p>Function that validates the email input (at least 8 characters). Adds/removes red border.</p>
function validateEmail() {
    let emailField = document.getElementById("email");
    let emailValue = emailField.value.trim();

    if (emailValue.length < 8) {
        emailField.classList.add("invalid-email");
        return false;
    } else {
        emailField.classList.remove("invalid-email");
        return true;
    }
}

// <p>Combined function to run both checks. Blocks submission if errors exist.</p>
function validateForm() {
    let allFieldsFilled = checkMissing();
    let emailValid = validateEmail();

    if (!allFieldsFilled || !emailValid) {
        alert("Form submission blocked. Please complete all fields and check your email.");
        return false;
    } else {
        alert("Form submitted successfully!");
        return true;
    }
}

// Event listener for the submit button
document.getElementById("submitBtn").addEventListener("click", validateForm);
