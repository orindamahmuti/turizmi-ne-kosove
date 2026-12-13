function togglePassword(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Fshih";
    } else {
        input.type = "password";
        button.textContent = "Shfaq";
    }
}

function showMessage(text) {
    document.getElementById("message").innerText = text;
}

function register() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;
    const interest = document.getElementById("interest").value;
    const visitor = document.querySelector('input[name="visitor"]:checked');
    const terms = document.getElementById("terms").checked;

    if (name === "" || email === "") {
        showMessage("Plotësoni emrin dhe emailin.");
    } else if (password.length < 8) {
        showMessage("Fjalëkalimi duhet të ketë së paku 8 karaktere.");
    } else if (password !== confirm) {
        showMessage("Fjalëkalimet nuk përputhen.");
    } else if (interest === "") {
        showMessage("Zgjidhni interesin kryesor.");
    } else if (!visitor) {
        showMessage("Zgjidhni llojin e vizitorit.");
    } else if (!terms) {
        showMessage("Duhet t'i pranoni kushtet e përdorimit.");
    } else {
     document.getElementById("message").innerHTML =
            'Formulari u plotësua. <a href="rreth-nesh.html">Vazhdo te rreth nesh</a>';
    }
}

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        showMessage("Plotësoni emailin dhe fjalëkalimin.");
    } else {
        document.getElementById("message").innerHTML =
            'Formulari u plotësua. <a href="rreth-nesh.html">Vazhdo te rreth nesh</a>';
    }
}