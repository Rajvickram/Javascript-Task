document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    // Get field values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const course = document.getElementById("course").value;
    const errorMessage = document.getElementById("errorMessage");
  
    // Clear previous error message
    errorMessage.textContent = "";
  
    // Validations
    if (!fullName) {
      errorMessage.textContent = "Full Name is required.";
      return;
    }
  
    if (!/^[a-zA-Z ]+$/.test(fullName)) {
      errorMessage.textContent = "Full Name must contain only letters and spaces.";
      return;
    }
  
    if (!email) {
      errorMessage.textContent = "Email is required.";
      return;
    }
  
    if (!/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      errorMessage.textContent = "Invalid email format.";
      return;
    }
  
    if (!phone) {
      errorMessage.textContent = "Phone Number is required.";
      return;
    }
  
    if (!/^\d{10}$/.test(phone)) {
      errorMessage.textContent = "Phone Number must be 10 digits.";
      return;
    }
  
    if (!dob) {
      errorMessage.textContent = "Date of Birth is required.";
      return;
    }
  
    const age = calculateAge(new Date(dob));
    if (age < 16 || age > 60) {
      errorMessage.textContent = "Age must be between 16 and 60.";
      return;
    }
  
    if (!course || course === "default") {
      errorMessage.textContent = "Please select a course.";
      return;
    }
  
    // If all validations pass
    alert("Registration successful!");
    document.getElementById("studentForm").reset();
  });
  
  // Helper function to calculate age
  function calculateAge(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
  