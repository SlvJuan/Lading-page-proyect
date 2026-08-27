const formulario = document.getElementById("registrationUser");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const numberUser = document.getElementById("number-user").value;


    // Comprobar que las contraseñas coincidan

    if (password !== confirmPassword) {

        alert("Las contraseñas no coinciden.");

        return;
    }


    // Crear objeto con los datos del usuario

    const usuario = {
        username: username,
        email: email,
        password: password,
        numberUser: numberUser
    };


    // Guardar usuario

    localStorage.setItem("usuario", JSON.stringify(usuario));


    // Mostrar mensaje

    alert("Cuenta creada correctamente.");


    // Ir al Login

    window.location.href = "../iniciarsesion/index.html";

});