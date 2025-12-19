const CLAVE = "1234"; // contraseña académica

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (pass === CLAVE) {
        window.location.href = "intranet-panel.html";
    } else {
        error.classList.remove("d-none");
    }
});