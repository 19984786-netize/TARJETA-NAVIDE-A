
// ELEMENTOS PRINCIPALES
const regalo = document.getElementById("regalo");
const botonAbrir = document.getElementById("abrirRegalo");
const portada = document.getElementById("portada");
const contenido = document.getElementById("contenido");
const contenedorNieve = document.getElementById("nieve");

// SECCIONES
const secciones = ["carta", "galeria", "dedicatoria", "video"];

// ABRIR REGALO
if (botonAbrir && regalo && portada && contenido) {
    botonAbrir.addEventListener("click", () => {

        regalo.classList.add("abierto");

        botonAbrir.disabled = true;
        botonAbrir.textContent = "¡TU SORPRESA ESTÁ AQUÍ! ❤️";

        setTimeout(() => {
            portada.classList.add("oculto");
            contenido.classList.remove("oculto");

            mostrarSeccion("carta");
        }, 1100);

    });
}

// MOSTRAR UNA SECCIÓN A LA VEZ
function mostrarSeccion(nombre) {

    secciones.forEach(id => {
        const seccion = document.getElementById(id);

        if (seccion) {
            seccion.classList.add("oculto");
        }
    });

    const seccionActual = document.getElementById(nombre);

    if (seccionActual) {
        seccionActual.classList.remove("oculto");

        setTimeout(() => {
            seccionActual.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);
    }
}

// BOTONES PARA CONTINUAR
document.querySelectorAll(".continuar").forEach(boton => {

    boton.addEventListener("click", () => {
        const siguiente = boton.dataset.siguiente;

        if (secciones.includes(siguiente)) {
            mostrarSeccion(siguiente);
        }
    });

});

// NIEVE NAVIDEÑA
function crearNieve() {

    if (!contenedorNieve) return;

    const copo = document.createElement("div");

    copo.classList.add("copo");

    copo.textContent = Math.random() > 0.5 ? "❄" : "✧";

    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = (Math.random() * 15 + 10) + "px";
    copo.style.opacity = Math.random() * 0.7 + 0.3;

    const duracion = Math.random() * 5 + 5;

    copo.style.animationDuration = duracion + "s";

    contenedorNieve.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, duracion * 1000);

}

// INICIAR NIEVE
setInterval(crearNieve, 250);
