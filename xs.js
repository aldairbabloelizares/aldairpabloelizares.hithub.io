const form = document.getElementById("loginForm");
const usuario = document.getElementById("usuario");
const contrasena = document.getElementById("contrasena");
const boton = document.getElementById("continuar");

const imagenFeliz = document.getElementById("imagen-feliz");
const imagenMolesta = document.getElementById("imagen-molesta");

// Acción cuando se intenta pasar el mouse sobre el botón
boton.addEventListener("mouseover", () => {
  if (usuario.value === "" || contrasena.value === "") {
    // Cambia de imagen feliz a molesta
    imagenFeliz.style.opacity = 0;
    imagenMolesta.style.opacity = 1;

    // Mueve el botón de forma traviesa
    const offsetX = Math.random() * 150 - 75;
    const offsetY = Math.random() * 100 - 50;
    boton.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  } else {
    imagenFeliz.style.opacity = 1;
    imagenMolesta.style.opacity = 0;
    boton.style.transform = "translate(0, 0)";
  }
});

// Acción al enviar formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (usuario.value !== "" && contrasena.value !== "") {
    alert("¡Inicio de sesión exitoso!");
    // Puedes redirigir a otra página aquí
    // window.location.href = "pagina.html";
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (usuario.value !== "" && contrasena.value !== "") {
    window.location.href = "menu.html"; // ← Redirige al nuevo menú
  }
});
