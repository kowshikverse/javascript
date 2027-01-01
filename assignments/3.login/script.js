const validUsername = "kowshik";
const validPassword = "12345";

function login(event) {
    event?.preventDefault();

    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value;
    const message = document.querySelector("#message");

    if (password.length < 5) {
        message.textContent = "Password must be at least 5 characters long.";
        message.style.color = "red";
        return;
    }

    if (username === validUsername && password === validPassword) {
        message.textContent = "Login successful.";
        message.style.color = "green";
    } else {
        message.textContent = "Login failed.";
        message.style.color = "red";
    }
}

