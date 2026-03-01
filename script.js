// Registration validation
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;
        clearRegisterErrors();

        const surname = document.getElementById("surname").value.trim();
        const name = document.getElementById("name").value.trim();
        const nickname = document.getElementById("nickname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (surname.length < 2) {
            setError("surnameError", "Minimum 2 characters");
            valid = false;
        }

        if (name.length < 2) {
            setError("nameError", "Minimum 2 characters");
            valid = false;
        }

        if (nickname.length < 4) {
            setError("nicknameError", "Minimum 4 characters");
            valid = false;
        }

        if (!validateEmail(email)) {
            setError("emailError", "Invalid email");
            valid = false;
        }

        if (password.length < 8) {
            setError("passwordError", "Minimum 8 characters");
            valid = false;
        }

        if (password !== confirmPassword) {
            setError("confirmPasswordError", "Passwords do not match");
            valid = false;
        }

        if (valid) {
            document.getElementById("registerSuccess").textContent = "Registration successful!";
            registerForm.reset();
        }
    });
}

// Login validation
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;

        const nickname = document.getElementById("loginNickname").value.trim();
        const password = document.getElementById("loginPassword").value;

        document.getElementById("loginNicknameError").textContent = "";
        document.getElementById("loginPasswordError").textContent = "";

        if (nickname === "") {
            document.getElementById("loginNicknameError").textContent = "Required field";
            valid = false;
        }

        if (password === "") {
            document.getElementById("loginPasswordError").textContent = "Required field";
            valid = false;
        }

        if (valid) {
            document.getElementById("loginSuccess").textContent = "Login successful!";
            loginForm.reset();
        }
    });
}

function setError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearRegisterErrors() {
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    const success = document.getElementById("registerSuccess");
    if (success) success.textContent = "";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}