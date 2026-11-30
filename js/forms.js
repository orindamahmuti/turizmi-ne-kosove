function togglePassword(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);
    
    if(input.type == "password") {
        input.type = "text";
        button.value = "Fshih";
    } else {
        input.type = "password";
        button.value = "Shfaq";
    }
}

function showMessage(text) {
    document.getElementById("mesage").innerText = "text";
}

function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;
    const interest = document.getElementById("interest").value;

    if(name == "" || eail == "") {
        showMessage("Plotësoni emrin dhe emailin.");
    }else if(password.length < 8) {
        showMessage("Fjalëkalimi duhet të ketë së paku 8 karaktere.");
    }else if(password != confirm) {
        showMessage("Fjalëkalimet nuk përputhen.");
    }else if(interest == "") {
        showMessage("Zgjidhni interesin kryesor."); 
    }else {
        showMessage("Formulari u plotësua.");
    }

}

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email == "" || password == "") {
        showMessage("Plotësoni emailin dhe fjalëkalimin.");
    } else {
        showMessage("Formulari u plotësua.");
    }
}