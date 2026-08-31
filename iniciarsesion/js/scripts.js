const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const storedUser = localStorage.getItem("usuario");

    if (storedUser) {
        const usuario = JSON.parse(storedUser);
        if (usuario.email === email && usuario.password === password) {
            alert(`¡Bienvenido de nuevo, ${usuario.username || 'Ciclista'}!`);
            window.location.href = "../index.html";
            return;
        }
    }

    // Si no coincide o no hay usuario registrado aún, permitimos demo o mostramos mensaje
    if (storedUser) {
        alert("Correo o contraseña incorrectos. Por favor, verifica tus datos.");
    } else {
        alert("No se encontró ningún usuario registrado en este dispositivo. Puedes registrarte primero.");
        window.location.href = "../registrousuario/index.html";
    }
});
