document.getElementById("registrationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (fullname === ""){
        message.textContent = "Name is required";
        message.style.color = "red";
        return;
    }
    
    if (fullname.length < 3){
        message.textContent = "The minimum character limit is 3";
        message.style.color = "red";
        return;
    }
    
    if (email === ""){
        message.textContent = "Email is required";
        message.style.color = "red";
        return;
    }

    if (age === "" || isNaN(age) || age < 18){
        message.textContent = "Age is required and must be 18 and above";
        message.style.color = "red";
        return
    }
    if (password === "" || confirmPassword === "") {
        message.textContent = "Password fields cannot be empty.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword){
        message.textContent = "Passwords don't match";
        message.style.color = "red";
    }

    message.textContent = "Registration was successful";
    message.style.color = "green";






})