//validacion formulario de contacto
const form = document.getElementById("formContacto");
const nombre = document.getElementById("nombre2");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje2");
const mensajeFormulario = document.getElementById("mensajeFormulario");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (
    nombre.value.trim() === "" ||
    correo.value.trim() === "" ||
    mensaje.value.trim() === ""
  ) {
    mensajeFormulario.textContent = "⚠️ Completá todos los campos";
    mensajeFormulario.style.color = "red";
    return;
  }

  if (!correo.value.includes("@")) {
    mensajeFormulario.textContent = "⚠️ El correo no es válido";
    mensajeFormulario.style.color = "red";
    return;
  }

  mensajeFormulario.textContent = "✅ Formulario enviado correctamente";
  mensajeFormulario.style.color = "green";
});


