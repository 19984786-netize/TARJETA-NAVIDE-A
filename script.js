
// ELEMENTOS
const regalo = document.getElementById("regalo");
const botonAbrir = document.getElementById("abrirRegalo");
const contenido = document.getElementById("contenido");

const secciones = [
    "carta",
    "galeria",
    "dedicatoria",
    "video"
];

// ABRIR REGALO
botonAbrir.addEventListener("click", () => {

    regalo.classList.add("abierto");

    botonAbrir.disabled = true;
    botonAbrir.textContent = "¡TU SORPRESA ESTÁ AQUÍ! ❤️";

    setTimeout(() => {

        document.getElementById("portada").classList.add("oculto");

        contenido.classList.remove("oculto");

        mostrarSeccion("carta");

    }, 1100);

});

// MOSTRAR UNA SECCIÓN A LA VEZ
function mostrarSeccion(nombre) {

    secciones.forEach(id => {
        document.getElementById(id).classList.add("oculto");
    });

    const seccion = document.getElementById(nombre);

    seccion.classList.remove("oculto");

    setTimeout(() => {
        seccion.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 100);

}

// BOTONES PARA CONTINUAR
document.querySelectorAll(".continuar").forEach(boton => {

    boton.addEventListener("click", () => {

        const siguiente = boton.dataset.siguiente;

        mostrarSeccion(siguiente);

    });

});

// NIEVE NAVIDEÑA
function crearNieve() {

    const copo = document.createElement("div");

    copo.classList.add("copo");

    copo.textContent = Math.random() > 0.5 ? "❄" : "✧";

    copo.style.left = Math.random() * 100 + "vw";

    copo.style.fontSize = (Math.random() * 15 + 10) + "px";

    copo.style.opacity = Math.random() * 0.7 + 0.3;

    const duracion = Math.random() * 5 + 5;

    copo.style.animationDuration = duracion + "s";

    document.getElementById("nieve").appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, duracion * 1000);

}

// INICIAR EFECTO DE NIEVE
setInterval(crearNieve, 250);
