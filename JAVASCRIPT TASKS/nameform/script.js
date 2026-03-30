const form=document.getElementById("nameform");
form.addEventListener("submit",function (e){
    console.log(e);
    
    e.preventDefault();
    const fname=document.getElementById("fullname");
    const email=document.getElementById("email");
    const dob=document.getElementById("dob");
    const gender=document.getElementById("gender");

    let isValid=true;

    document.querySelectorAll(".alert").forEach((alert)=>(alert.textContent=""));

    const nameRegex = /^[a-zA-Z]{1,30}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;

    if(!fname.value){
        document.getElementById("fullname-error").textContent="Please fill";
        isValid=false;
    }
    else if(!nameRegex.test(fname.value))
    {
        document.getElementById("fullname-error").textContent="Your character must be below 50";
        isValid=false;
    
    }
    if(!email.value){
        document.getElementById("email-error").textContent="Please fill";
        isValid=false;
    }
    else if(!emailRegex.test(email.value))
    {
        document.getElementById("email-error").textContent="Your character must be have @ symbol";
        isValid=false;
    
    }
    const today=new Date;
    const bday=new Date(dob.value);
    const age=today.getFullYear()-bday.getFullYear();
    const month=today.getMonth()-bday.getMonth();
    if(!dob.value){
        document.getElementById("dob-error").textContent="please fill";
        isValid=false;
    }
    else if (age<18 ||(age===18 && month<0)){
         document.getElementById("dob-error").textContent="age must be above 18";
         isValid=false;
    }
    
    if(!gender.value){
        document.getElementById("gender-error").textContent="Please fill";
        isValid=false;
    }
    if(isValid)
    {
        alert("report successfully");
    }
});
