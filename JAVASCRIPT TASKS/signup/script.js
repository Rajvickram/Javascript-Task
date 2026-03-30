const form=document.getElementById("myform");
form.addEventListener("submit",function (e){
    e.preventDefault();

    const fname=document.getElementById("fullname").value;
    const email=document.getElementById("email").value;
    const age=document.getElementById("age").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const interst=document.getElementById("interest").value;

    let isValid=true;
    document.querySelectorAll(".alert").forEach((alert) => (alert.textContent = ""));

    const nameRegex = /^[a-zA-Z]{1,50}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;

    if(!nameRegex.test(fname)){
        document.getElementById("fname-error").textContent="Letter should be 6 character";
        isValid=false;
    }
    if(!emailRegex.test(email))
    {
        document.getElementById("email-error").textContent="email should have @ symbol";
        isValid=false;
    }
    if(isNaN(age) || age<=18)
    {
        document.getElementById("age-error").textContent="age should be above 18";
        isValid=false;
    }
    if(!gender){
        document.getElementById("gender-error").textContent="please select the gender";
        isValid=false;
    }
    if(!interest)
    {
        document.getElementById("interest-error").textContent="please select the inertest";
        isValid=false;
    }

    if(isValid){
        alert("successfully submitted");
    }

})