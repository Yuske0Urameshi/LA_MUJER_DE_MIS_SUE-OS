const palabras = [
    "Te amo", "Mi vida", "Eres mi sueño", "Mi corazón",
    "Mi niña hermosa", "Mi tesoro", "Mi todo",
    "Eres perfecta", "Mi luz", "Mi alegría",
    "Gracias por existir", "Mi destino", "Contigo todo"
];

const emojis = ["💖","💞","💕","💓","💗","💘","🌹","🥺","✨","❤️","💘","💟"];

function crearElemento() {
    const elemento = document.createElement("div");
    elemento.classList.add("falling");

    // 50% palabra / 50% emoji
    if (Math.random() > 0.5) {
        elemento.textContent = palabras[Math.floor(Math.random() * palabras.length)];
        const size = Math.random() * (60 - 25) + 25;
        elemento.style.fontSize = size + "px";

        // Paleta más amplia de colores
        const colores = ["#ff9eb5", "#ffd4e5", "#ffb7d1", "#ffc7de", "#ff8bb0",
                         "#8BC34A", "#00BCD4", "#FFC107", "#FF5722", "#9C27B0", "#3F51B5"];
        elemento.style.color = colores[Math.floor(Math.random() * colores.length)];
    } else {
        elemento.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        elemento.style.fontSize = (Math.random() * 20 + 20) + "px";
    }

    // posición horizontal aleatoria
    elemento.style.left = Math.random() * window.innerWidth + "px";
    elemento.style.top = "-50px";

    document.body.appendChild(elemento);

    const duracion = Math.random() * (7 - 4) + 4;
    elemento.style.animation = `caer ${duracion}s linear forwards, brillo 1.2s infinite alternate ease-in-out`;

    setTimeout(() => elemento.remove(), duracion * 1000);
}

setInterval(crearElemento, 250);

/* Música al primer click */
document.addEventListener("click", () => {
    const music = document.getElementById("bg-music");
    if (music) {
        music.volume = 0.4;
        music.play();
    }
}, { once: true });

/* Corazones al tocar */
document.addEventListener("click", (e) => {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.classList.add("tocar");
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
});
