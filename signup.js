document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const userData = {
        username,
        email,
        password
    };

    localStorage.setItem("heavenshare_user", JSON.stringify(userData));

    alert("Signup successful! Please login.");
    window.location.href = "login.html";
});