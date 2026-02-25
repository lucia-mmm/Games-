const FECHA_INICIO = new Date(2025, 9, 1); 

const mazo = [
    { 
        img: "img1.jpeg" ,
        desc: "Arrancamos el año de la mejor manera, juntos uwu", 
        fechaReal: new Date(2026, 0, 1) // 1 enero 2026
    },
    { 
        img: "img2.jpeg", 
        desc: "Nuestro LEGEN (wait for) DARY 14 de febrero en Punta Ballena", 
        fechaReal: new Date(2026, 1, 14) // 14 Febrero 2026
    },
  
    { 
        img: "img3.jpeg", 
        desc: "Mi cumplee !! si le erras esto meodias...", 
        fechaReal: new Date(2025, 10, 18) // 18 Noviembre 2025
    },
    { 
        img: "img4.jpeg", 
        desc: "Mi primer despedida de U re gay :(", 
        fechaReal: new Date(2025, 10, 15) // 15 noviembre 2025
    },
    { 
        img: "img5.jpeg", 
        desc: "No llegabamos mas al Faro", 
        fechaReal: new Date(2025, 10, 9) // 9 noviembre 2025
    },
    { 
        img: "img6.jpeg", 
        desc: "Fuimos a un Playroom, donde me humillaste en bowling... y en carreras...", 
        fechaReal: new Date(2025, 10, 8) // 8 noviembre 2025
    },
      { 
        img: "img7.jpeg", 
        desc: "Gran Halloween... Devoramos con el disfraz", 
        fechaReal: new Date(2025, 10, 1) // 1 noviembre 2025
    },
    { 
        img: "img8.jpeg" ,
        desc: "Noche de Skincare en la bañera", 
        fechaReal: new Date(2025, 9, 19) // 19 octubre 2025
    },
    
    { 
        img: "img9.jpeg", 
        desc: "Cuando llegué por primera vez a Montevideo... y llegaste tarde jksjas", 
        fechaReal: new Date(2025, 9, 31) // 31 octubre 2025
    },
    { 
        img: "img10.jpeg", 
        desc: "Paseo por el Barrio Chino (gran latas)", 
        fechaReal: new Date(2025, 9, 14) // 14 Octubre 2025
    },
    { 
        img: "img11.jpeg", 
        desc: "Conociendo el Jardin Japones con mi gay favorito", 
        fechaReal: new Date(2025, 9, 12) // 12 Octubre 2025
    },
    { 
        img: "img12.jpeg", 
        desc: "Nuestra PRIMER foto juntos (sali horrible, t quiero)", 
        fechaReal: new Date(2025, 9, 10) // 10 Octubre 2025
    },
    
];

let indiceActual = 0;
let puntosTotales = 0;
let respondido = false;
let resultadosRondas = [];

const imgEle = document.getElementById('current-img');
const dateDisplay = document.getElementById('date-display');
const slider = document.getElementById('date-slider');
const mainBtn = document.getElementById('main-btn');
const descBox = document.getElementById('desc-box');
const badge = document.getElementById('result-badge');

mazo.sort(() => Math.random() - 0.5);

function getFechaFormat(val) {
    let d = new Date(FECHA_INICIO);
    d.setDate(FECHA_INICIO.getDate() + parseInt(val));
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

slider.oninput = () => {
    dateDisplay.innerText = getFechaFormat(slider.value);
};

function iniciarRonda() {
    const item = mazo[indiceActual];
    imgEle.src = item.img;
    descBox.innerText = item.desc;
    descBox.classList.add('hidden');
    badge.classList.add('hidden');
    slider.disabled = false;
    mainBtn.innerText = "ENVIAR";
    respondido = false;
    document.getElementById('ronda-val').innerText = indiceActual + 1;
}

mainBtn.onclick = () => {
    if (!respondido) {
        const dElegida = new Date(FECHA_INICIO);
        dElegida.setDate(FECHA_INICIO.getDate() + parseInt(slider.value));
        
        const dReal = mazo[indiceActual].fechaReal;
        const diffMs = Math.abs(dElegida - dReal);
        const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        let pts = 0;
        if (diffDias === 0) pts = 100;
        else if (diffDias <= 2) pts = 80;
        else if (diffDias <= 7) pts = 40;

        puntosTotales += pts;
        resultadosRondas.push(pts);
        
        document.getElementById('puntos-val').innerText = puntosTotales;
        document.getElementById('real-date-val').innerText = dReal.toLocaleDateString('es-ES', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

        badge.className = ""; 
        if (pts === 100) badge.classList.add('score-100');
        else if (pts === 80) badge.classList.add('score-80');
        else if (pts === 40) badge.classList.add('score-40');
        else badge.classList.add('score-0');
        
        badge.classList.remove('hidden');
        descBox.classList.remove('hidden');
        slider.disabled = true;
        mainBtn.innerText = "SIGUIENTE";
        respondido = true;
    } else {
        indiceActual++;
        if (indiceActual < mazo.length) {
            iniciarRonda();
        } else {
            mostrarFinal();
        }
    }
};

function mostrarFinal() {
    
    localStorage.setItem('level4Completed', 'true');

    document.getElementById('game-board').classList.add('hidden');
    document.getElementById('game-header').classList.add('hidden');
    document.getElementById('final-screen').classList.remove('hidden');
    document.getElementById('total-val').innerText = puntosTotales;

    const btnFinal = document.querySelector('.retry-btn');
    if (btnFinal) {
        btnFinal.innerText = "VOLVER AL MENU";
        btnFinal.onclick = () => {
            window.location.href = "index.html"; 
        };
    }

    const grid = document.getElementById('summary-grid');
    grid.innerHTML = ""; 

    mazo.forEach((item, i) => {
        const pts = resultadosRondas[i];
        let colorClass = "";
        if (pts === 100) colorClass = "score-100";
        else if (pts === 80) colorClass = "score-80";
        else if (pts === 40) colorClass = "score-40";
        else colorClass = "score-0";

        grid.innerHTML += `
            <div class="summary-item">
                <img src="${item.img}">
                <div class="score-badge ${colorClass}">${pts}</div>
            </div>`;
    });

    localStorage.setItem('level4Completed', 'true');
}

const heartsContainer = document.querySelector(".hearts-bg");
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    if (heartsContainer) heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 300);

iniciarRonda();