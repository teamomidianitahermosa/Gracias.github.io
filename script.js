// Elementos del HTML
const sobreWrapper = document.getElementById('contenedor-sobre');
const sobre = document.getElementById('sobre');
const contenedorCarta = document.getElementById('contenedor-carta');
const tituloEscena = document.getElementById('titulo-escena');
const textoCarta = document.getElementById('texto-carta');
const btnSiguiente = document.getElementById('btn-siguiente');
const musica = document.getElementById('musica-fondo');
const btnAudio = document.getElementById('btn-audio');
const efectoFondo = document.getElementById('efecto-fondo');

// Elementos de las imágenes en las esquinas
const imgIzq = document.getElementById('img-izq');
const imgDer = document.getElementById('img-der');
const placeholderIzq = document.getElementById('placeholder-izq');
const placeholderDer = document.getElementById('placeholder-der');

// Datos de cada escena
const escenas = [
    {
        tema: "tema-libro-vida",
        efecto: "petalos",
        titulo: "Parte 1: Una historia inolvidable",
        texto: "Aquí irá el primer párrafo de tu carta (con los colores de Manolo y María).",
        imagenIzq: "manolo.png",
        imagenDer: "maria.png"
    },
    {
        tema: "tema-jack-sally",
        efecto: "nieve",
        titulo: "Parte 2: Simplemente destinados",
        texto: "Aquí irá el segundo párrafo de tu carta (con los colores de Jack y Sally).",
        imagenIzq: "jack.png",
        imagenDer: "sally.png"
    },
    {
        tema: "tema-cadaver-novia",
        efecto: "mariposas",
        titulo: "Parte 3: Más allá de todo",
        texto: "Aquí irá el mensaje final de tu carta (con los colores de Víctor y Emily).",
        imagenIzq: "victor.png",
        imagenDer: "emily.png"
    }
];

let escenaActual = 0;

// 1. Evento al tocar el sobre
sobreWrapper.addEventListener('click', () => {
    sobre.classList.add('abierto');
    
    musica.play().catch(() => {
        console.log("Agrega tu archivo guitarra.mp3 para escuchar el audio.");
    });
    btnAudio.classList.remove('oculto');

    setTimeout(() => {
        sobreWrapper.classList.add('oculto');
        contenedorCarta.classList.remove('oculto');
        
        placeholderIzq.classList.add('oculto');
        placeholderDer.classList.add('oculto');
        imgIzq.classList.remove('oculto');
        imgDer.classList.remove('oculto');

        cargarEscena(0);
    }, 800);
});

// 2. Función optimizada para generar pétalos, nieve o mariposas
function crearEfectoAmbiental(tipo) {
    efectoFondo.innerHTML = ''; // Limpia las partículas de la escena anterior
    const fragmento = document.createDocumentFragment();
    const cantidad = window.innerWidth < 600 ? 15 : 24; // Menos carga en celular

    const coloresPetalos = ['#ffb703', '#fb8500', '#ff9f1c', '#ffd166'];

    for (let i = 0; i < cantidad; i++) {
        const particula = document.createElement('div');
        particula.classList.add('particula');

        // Posición y tiempos aleatorios para que se vea natural
        const posLeft = Math.random() * 100;
        const duracion = 6 + Math.random() * 6; // Entre 6 y 12 segundos
        const retraso = Math.random() * 5;

        particula.style.left = `${posLeft}%`;
        particula.style.animationDuration = `${duracion}s`;
        particula.style.animationDelay = `-${retraso}s`; // Empiezan ya distribuidas

        if (tipo === 'petalos') {
            particula.classList.add('petalo');
            const tamano = 10 + Math.random() * 8;
            particula.style.width = `${tamano}px`;
            particula.style.height = `${tamano * 0.7}px`;
            particula.style.backgroundColor = coloresPetalos[i % coloresPetalos.length];
        } 
        else if (tipo === 'nieve') {
            particula.classList.add('copo');
            const tamano = 6 + Math.random() * 8;
            particula.style.width = `${tamano}px`;
            particula.style.height = `${tamano}px`;
        } 
        else if (tipo === 'mariposas') {
            particula.classList.add('mariposa');
            particula.textContent = '🦋';
            particula.style.fontSize = `${14 + Math.random() * 10}px`;
        }

        fragmento.appendChild(particula);
    }

    efectoFondo.appendChild(fragmento);
}

// 3. Función para cambiar colores, textos, imágenes y efectos
function cargarEscena(indice) {
    const datos = escenas[indice];
    
    document.body.className = datos.tema;
    tituloEscena.textContent = datos.titulo;
    textoCarta.textContent = datos.texto;
    imgIzq.src = datos.imagenIzq;
    imgDer.src = datos.imagenDer;

    crearEfectoAmbiental(datos.efecto);

    btnSiguiente.textContent = (indice === escenas.length - 1) 
        ? "Volver a leer 🔄" 
        : "Siguiente ✨";
}

// 4. Botón para avanzar entre escenas
btnSiguiente.addEventListener('click', () => {
    escenaActual = (escenaActual + 1) % escenas.length;
    cargarEscena(escenaActual);
});

// 5. Control para pausar/reanudar la música
btnAudio.addEventListener('click', () => {
    if (musica.paused) {
        musica.play();
        btnAudio.textContent = "🎵";
    } else {
        musica.pause();
        btnAudio.textContent = "🔇";
    }
});
