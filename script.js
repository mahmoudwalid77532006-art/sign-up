const form = document.getElementById("signupForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    let valid = true;

    if (name.value.trim() === "") {
        nameError.textContent = "Required";
        valid = false;
    }

    if (email.value.trim() === "") {
        emailError.textContent = "Required";
        valid = false;
    }

    if (password.value.length < 6) {
        passwordError.textContent = "Min 6 characters";
        valid = false;
    }

    if (password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "Not match";
        valid = false;
    }

    if (valid) {
        alert("Account Created ✔");
        form.reset();
    }
});

/* PASSWORD TOGGLE */
function togglePassword(id, icon){

    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.innerHTML = "🙈";
    } else {
        input.type = "password";
        icon.innerHTML = "👁";
    }
}