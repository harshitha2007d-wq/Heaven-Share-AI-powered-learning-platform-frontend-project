const user = JSON.parse(localStorage.getItem("heavenshare_user"));

if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
}

document.getElementById("username").innerText =
    "Welcome, " + user.username + " 👋";

function logout() {
    localStorage.removeItem("heavenshare_user");
    window.location.href = "login.html";
}

function go(page) {
    window.location.href = page;
}