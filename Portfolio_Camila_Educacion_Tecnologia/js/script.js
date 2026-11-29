// Menú adaptable para pantallas pequeñas
const botonMenu = document.getElementById("menu-boton");
const navegacion = document.getElementById("navegacion");

if (botonMenu && navegacion) {
  botonMenu.addEventListener("click", () => {
    const estaAbierto = navegacion.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", estaAbierto);
    botonMenu.textContent = estaAbierto ? "✕" : "☰";
  });
}

// Alternar entre tema claro y oscuro
const botonTema = document.getElementById("tema-boton");
if (botonTema) {
  botonTema.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
    botonTema.textContent = document.body.classList.contains("oscuro") ? "☀" : "☼";
  });
}

// Filtros de propuestas en la página Formación
const botonesFiltro = document.querySelectorAll(".filtro");
const propuestas = document.querySelectorAll(".propuesta");
const estadoFiltro = document.getElementById("estado-filtro");

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    const categoria = boton.dataset.filtro;
    botonesFiltro.forEach((b) => b.classList.remove("seleccionado"));
    boton.classList.add("seleccionado");

    let visibles = 0;
    propuestas.forEach((tarjeta) => {
      const coincide = categoria === "todos" || tarjeta.dataset.categoria === categoria;
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    });

    if (estadoFiltro) {
      estadoFiltro.textContent = `Se muestran ${visibles} propuesta(s).`;
    }
  });
});

// Formulario de contacto: validación de campos y mensaje de confirmación
const formulario = document.getElementById("form-contacto");
if (formulario) {
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const tema = document.getElementById("tema");
  const mensaje = document.getElementById("mensaje");
  const contador = document.getElementById("contador");
  const mensajeExito = document.getElementById("mensaje-exito");

  if (mensaje && contador) {
    mensaje.addEventListener("input", () => {
      contador.textContent = `${mensaje.value.length} / 300 caracteres`;
    });
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    document.querySelectorAll(".error").forEach((e) => e.textContent = "");
    mensajeExito.textContent = "";

    let valido = true;
    if (nombre.value.trim().length < 3) {
      document.getElementById("error-nombre").textContent = "Ingresá un nombre de al menos 3 caracteres.";
      valido = false;
    }

    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronCorreo.test(correo.value.trim())) {
      document.getElementById("error-correo").textContent = "Ingresá un correo electrónico válido.";
      valido = false;
    }

    if (!tema.value) {
      document.getElementById("error-tema").textContent = "Seleccioná un motivo de contacto.";
      valido = false;
    }

    if (mensaje.value.trim().length < 15) {
      document.getElementById("error-mensaje").textContent = "El mensaje debe tener al menos 15 caracteres.";
      valido = false;
    }

    if (valido) {
      mensajeExito.textContent = "¡Perfecto! Los datos son válidos. Esta demostración no envía el mensaje, pero la validación funcionó correctamente.";
      formulario.reset();
      if (contador) contador.textContent = "0 / 300 caracteres";
    }
  });
}
