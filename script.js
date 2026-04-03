// ================= LOGIN FUNCTION =================
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html";
    } else {
        alert("Wrong credentials!");
    }
}

// ================= CHECK LOGIN =================
function checkLogin() {
    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
        window.location.href = "login.html";
    }
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}

// ================= UPLOAD CERTIFICATE =================
function uploadFile(event, section) {
    let file = event.target.files[0];
    let reader = new FileReader();

    reader.onload = function () {
        localStorage.setItem(section, reader.result);
        displayFile(section);
    };

    if (file) {
        reader.readAsDataURL(file);
    }
}

// ================= DISPLAY CERTIFICATE =================
function displayFile(section) {
    let data = localStorage.getItem(section);

    if (data) {
        document.getElementById(section).innerHTML =
            `<img src="${data}" width="100%">`;
    }
}

// ================= LOAD DATA ON PAGE LOAD =================
window.onload = function () {
    // Check login for protected pages
    if (window.location.pathname.includes("index.html") ||
        window.location.pathname.includes("skills.html") ||
        window.location.pathname.includes("dashboard.html")) {
        checkLogin();
    }

    // Load certificates
    displayFile("ssc");
    displayFile("inter");
    displayFile(" B tech");
};