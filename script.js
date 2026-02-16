const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const closeBtn = document.getElementById("closeBtn");
const loader = document.querySelector(".loader");
const letterText = document.getElementById("letter-text");

let isOpen = false;
let typingTimeout = null;
let isTyping = false;

// Texto principal de la carta
const message = `
Hay algo muy especial en la forma en que llegaste a mi vida.
No fue algo ruidoso ni repentino… fue suave y natural, como si poco a poco empezaras a ocupar un lugar que siempre estuvo esperándote.

Desde que comenzamos a hablar, sentí una tranquilidad contigo. Me gusta cómo piensas, cómo sientes, cómo eres. Hay algo en tu forma de mirar el mundo que me inspira y me da paz al mismo tiempo.

Y aunque la distancia nos separe en kilómetros, hay algo que no conoce distancias, lo que siento cuando hablo contigo, cuando escucho tu voz en una llamada o en un audio, escucharía cada segundo cuando me cuentas tu día. Es en esos momentos donde confirmo que elegirte no es una casualidad, es una decisión que tomo con gusto.

Hay distancias que no rompen,
porque hay almas que ya decidieron quedarse.

Porque incluso en los silencios,
sigues siendo mi elección.

No sé qué nos traerá el futuro, pero sí sé algo muy claro y que deseo, y es que quiero tenerte a mi lado en el futuro. Hoy, aquí y ahora, me siento tan agradecido de compartir mi vida contigo.

Con cariño,
Edwin
`;

// Loader elegante
window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("fade-out");
    }, 2500);
});

// TYPEWRITER SEGURO
function typeWriter(text, element, speed = 90) {
    let i = 0;
    element.textContent = "";
    isTyping = true;

    function typing() {
        if (!isTyping) return; //  si se cerró, detener inmediatamente

        if (i >= text.length) {
            isTyping = false;
            showFinalMessage();
            return;
        }

        element.textContent += text[i];

        let delay = speed;

        if (text[i] === ",") delay = 250;
        if (text[i] === ".") delay = 420;
        if (text[i] === "…") delay = 500;
        if (text[i] === "\n") delay = 600;

        i++;
        typingTimeout = setTimeout(typing, delay);
    }

    typing();
}

// DETENER ESCRITURA
function stopTyping() {
    isTyping = false;

    if (typingTimeout) {
        clearTimeout(typingTimeout);
        typingTimeout = null;
    }
}

// Mostrar mensaje final
function showFinalMessage() {
    const final = document.createElement("div");
    final.classList.add("final-message");
    final.textContent = "Aunque estemos lejos, sigo eligiéndote.";

    const thanks = document.createElement("div");
    thanks.classList.add("thanks");
    thanks.textContent = "Gracias por abrir esto.";

    letterText.appendChild(final);
    letterText.appendChild(thanks);

    setTimeout(() => final.classList.add("show"), 300);
    setTimeout(() => thanks.classList.add("show"), 800);
}

// Abrir carta
envelope.addEventListener("click", () => {
    if (isOpen) return;

    isOpen = true;
    envelope.classList.add("open");

    setTimeout(() => {
        letter.classList.add("show");
        letter.scrollTop = 0;

        stopTyping(); //  por seguridad
        typeWriter(message, letterText, 90);
    }, 800);
});

// Cerrar carta
closeBtn.addEventListener("click", () => {
    isOpen = false;

    stopTyping(); //  detener escritura inmediatamente

    letter.classList.remove("show");

    setTimeout(() => {
        envelope.classList.remove("open");
        letterText.innerHTML = "";
    }, 600);
});

// Fecha dinámica
function setDate() {
    const options = {
        timeZone: "America/Mexico_City",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    const date = new Date().toLocaleDateString("es-MX", options);
    document.getElementById("current-date").textContent = date;
}

setDate();
// FAVICON SARITA DINÁMICO
const favicon = document.getElementById("dynamic-favicon");

// Título base
const baseTitle = "De mí para ti";

// Colores fcvn
const bgColor = "#1c2c44";
const gold = "#c6a75e";

let titleTimeout = null;

// SVG inicial con S
function setInitialFavicon() {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" rx="22" fill="${bgColor}"/>
        <text x="50%" y="62%" text-anchor="middle" 
              font-size="58" 
              font-family="Marcellus, serif" 
              fill="${gold}">
              S
        </text>
    </svg>`;
    
    favicon.href = "data:image/svg+xml," + encodeURIComponent(svg);
}

// SVG vector corazón roto
function setBrokenHeartFavicon() {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" rx="22" fill="${bgColor}"/>
        <path d="M50 75 
                 L30 55 
                 A12 12 0 0 1 50 40 
                 A12 12 0 0 1 70 55 
                 Z"
              fill="${gold}"/>
        <line x1="35" y1="40" x2="65" y2="70"
              stroke="${bgColor}"
              stroke-width="6"
              stroke-linecap="round"/>
    </svg>`;
    
    favicon.href = "data:image/svg+xml," + encodeURIComponent(svg);
}

// Inicial al cargar
setInitialFavicon();
document.title = baseTitle;

// Detectar cambio de pestaña
document.addEventListener("visibilitychange", () => {

    if (titleTimeout) {
        clearTimeout(titleTimeout);
        titleTimeout = null;
    }

    if (document.hidden) {
        document.title = "Mi amor vuelve...";
        setBrokenHeartFavicon();
    } else {
        document.title = "Te amo 🤍";
        setInitialFavicon();

        titleTimeout = setTimeout(() => {
            document.title = baseTitle;
        }, 2500);
    }
});
