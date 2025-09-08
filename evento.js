// Seleccionamos el botón y el div
const miDiv = document.getElementById("miDiv");
const btnSaludar = document.getElementById("btnSaludar");

// Función del botón
btnSaludar.addEventListener("click", function(event) {
    alert("Hola!");
    // Evita que el click se propague al div
    event.stopPropagation();
});

// Función del div
miDiv.addEventListener("click", function() {
    alert("Hola! Soy el div");
});
