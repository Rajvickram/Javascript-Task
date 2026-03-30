const form = document.getElementById("myForm");
form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form from submitting

    // Get field elements
    const fName = document.getElementById("firstName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const dob = document.getElementById("dob");
    const course = document.getElementById("course");

    let isValid = true;

    // Clear previous error messages and remove red borders
    document.querySelectorAll(".alert").forEach((alert) => (alert.textContent = ""));
    document.querySelectorAll("input, select").forEach((input) => input.classList.remove("error"));

    // Regular expressions for validation
    const nameRegex = /^[a-zA-Z]{1,30}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;
    const phoneRegex = /^[7-9][0-9]{9}$/;

    // Validation checks

    // First Name validation
    if (!fName.value) {
        document.getElementById("firstName-error").textContent = "Please fill.";
        fName.classList.add("error");
        isValid = false;
    } else if (!nameRegex.test(fName.value)) {
        document.getElementById("firstName-error").textContent = "First name must be 1-30 letters.";
        fName.classList.add("error");
        isValid = false;
    }

    // Email validation
    if (!email.value) {
        document.getElementById("email-error").textContent = "Please fill.";
        email.classList.add("error");
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        document.getElementById("email-error").textContent = "Invalid email address.";
        email.classList.add("error");
        isValid = false;
    }

    // Phone validation
    if (!phone.value) {
        document.getElementById("phone-error").textContent = "Please fill.";
        phone.classList.add("error");
        isValid = false;
    } else if (!phoneRegex.test(phone.value)) {
        document.getElementById("phone-error").textContent = "Phone must be 10 digits, starting with 7-9.";
        phone.classList.add("error");
        isValid = false;
    }

    // Date of Birth validation
    const today = new Date();
    const bDate = new Date(dob.value);
    const age = today.getFullYear() - bDate.getFullYear();
    const month = today.getMonth() - bDate.getMonth();
    if (!dob.value) {
        document.getElementById("dob-error").textContent = "Please fill.";
        dob.classList.add("error");
        isValid = false;
    } else if (age < 18 || (age === 18 && month < 0)) {
        document.getElementById("dob-error").textContent = "You must be at least 18 years old.";
        dob.classList.add("error");
        isValid = false;
    }

    // Course validation
    if (!course.value) {
        document.getElementById("course-error").textContent = "Please fill.";
        course.classList.add("error");
        isValid = false;
    }

    // If all validations pass, show success alert
    if (isValid) {
        alert("Form submitted successfully!");
    }
});
