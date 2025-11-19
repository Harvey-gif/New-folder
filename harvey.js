
let form = document.getElementById("form");
form.addEventListener("submit",(event) => {
    event.preventDefault()
    let fullname = document.getElementById("full-name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmpassword = document.getElementById("confirm-password").value;
    let message = document.getElementById("message");
    if (fullname === ""){
        message.textContent = "Name is required";
        message.style.color = "red"
        return;
    }
    if (password !== confirmpassword){
        message.textContent = "Passwords not matching";
        message.style.color = "red"
        return;
    }
    if (age === "" || isNaN(age) || age < 18){
        message.textContent = "Age is required and must be 18 and above";
        message.style.color = "red";
        return;
    }
     
    if (email === ""){
        message.textContent = "Email is required";
        message.style.color = "red";
        return;
    }
    if (password === "" || confirmpassword === "") {
        message.textContent = "Password fields cannot be empty.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmpassword){
        message.textContent = "Passwords don't match";
        message.style.color = "red";
    }

    message.textContent = "Registration was successful";
    message.style.color = "green";

})





