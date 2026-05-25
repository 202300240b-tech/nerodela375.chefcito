document.getElementById("formLogin").addEventListener("submit", function(e){

    e.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let clave = document.getElementById("clave").value;

    // USUARIO DEMO

    if(usuario === "admin" && clave === "1234"){

        alert("Bienvenido al sistema");

        window.location.href = "dashboard.html";

    }else{

        alert("Usuario o contraseña incorrectos");

    }

});