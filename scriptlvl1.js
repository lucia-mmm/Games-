const quizData = [
    { q: "¿Cuándo fué nuestra primera cita?", 
        a: "08/10/25", b: "10/10/25", c: "12/10/25", d: "14/10/25", 
        correct: "b",
         info: "Fué en la cafetería Amayta, yo usaba un vestido azul, y vos tenías la cara mal afeitada" },
    { q: "¿Quién dió el primer beso?", 
        a: "Lu :p", b: "un pelado", c: "Ambos", d: "Wondo", 
        correct: "a", 
        info: "No aguantaba más la tensión... estabas todo lindo" },
    { q: "¿Qué película o serie fué la primera que vimos juntos?",
         a: "Sin novedad en el frente", b: "El Dictador", c: "El mundial de LOL", d: "El Eternauta", 
         correct: "d",
          info: "jajaja a quién se le ocurre ver una serie EN EMISION kjjj" },
    { q: "¿Con qué bebida alcoholica rompí mi racha sobria estando juntos?", 
        a: "Vino Kosher", b: "Sake", c: "Red Label", d: "Gin Tonic", 
        correct: "b", 
        info: "La mejor parte sin dudas fué el mozo robot" },
    { q: "¿Qué plan sería la anti-cita entre nosotros?", 
        a: "Ir a un sushi libre", b: "Viajar a Punta del Este", c: "Una cafteria especialista en chocolate", d: "Todas", 
        correct: "d", 
        info: "Somos muy autistas para las dates jjj" },
    { q: "¿Cuál fué el primer mensaje que me enviaste?",
         a: "Freezer después de ser cortado por la espada de Trunks:",
        b: "Esto es por culpa de los grupos random que me meten con Wondo",
        c: "Sos la del meme de ¨como se sacan fotos las personas con ojos claros¨",
         d: "Sabes que la esposa del protagonista va a morir cuando se ve así en los flashback:",
          correct: "c", 
          info: "¨Y así fué cómo conocí a su madre...¨" },
    { q: "¿Que fantasia quiero cumplir con vos pronto?",
         a: "Vos vestido de maid", b: "un trio con una chica", c: "usar juguetes", d: "quemarte con cera", 
         correct: "a",
          info: "So Hot un Pelado Maid... pensalo..." },
    { q: "¿Qué Saga quiero que veamos juntos?", 
        a: "Guardianes de la Galaxia", b: "Star Wars", c: "El Señor de los Anillos", d: "Cars",
         correct: "b", 
         info: "Tenemos que sentar el culo y ver 6 horas de la mejor triología" },
    { q: "¿Quien dijo te amo primero?",
         a: "Wondo", b: "Lu uwu", c: "Rey", d: "El Santi", 
         correct: "c", 
         info: "Fue literalmente la escena de Ted y Robin... pero me pareció tierno" },
    { q: "¿We are Charlie Kirk?",
         a: "Si", b: "No", c: "Quién es Charlie Kirk", d: "WE CARRY THE FLAME", 
        correct: "d", 
        info: "We'll fight for the Gospel, we'll honor his name" }
];

let currentQuiz = 0;
let score = 0;
let lives = 3;
let selectedId = null;

const questionEl = document.getElementById('question');
const answerBtns = document.querySelectorAll('.answer-btn');
const confirmBtn = document.getElementById('confirm-btn');
const modal = document.getElementById('modal');
const livesContainer = document.getElementById('lives-container');
const progressEl = document.getElementById('progress');

loadQuiz();

function loadQuiz() {
    resetState();
    const currentData = quizData[currentQuiz];
    
    questionEl.innerText = currentData.q;
    document.getElementById('a').innerText = currentData.a;
    document.getElementById('b').innerText = currentData.b;
    document.getElementById('c').innerText = currentData.c;
    document.getElementById('d').innerText = currentData.d;
    
    progressEl.innerText = `Pregunta ${currentQuiz + 1}/${quizData.length}`;
}

function resetState() {
    selectedId = null;
    confirmBtn.disabled = true;
    confirmBtn.classList.remove('active');
    answerBtns.forEach(btn => {
        btn.classList.remove('selected', 'correct', 'wrong');
        btn.disabled = false;
    });
}

answerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        answerBtns.forEach(b => b.classList.remove('selected'));
        e.target.classList.add('selected');
        selectedId = e.target.id;
        confirmBtn.disabled = false;
        confirmBtn.classList.add('active');
    });
});

confirmBtn.addEventListener('click', () => {
    if (!selectedId) return;

    const correct = quizData[currentQuiz].correct;
    const selectedBtn = document.getElementById(selectedId);
    const isCorrect = selectedId === correct;
    
    confirmBtn.disabled = true;
    confirmBtn.classList.remove('active');
    answerBtns.forEach(b => b.disabled = true);

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        triggerFeedback("¡Correcto!", quizData[currentQuiz].info, true);
    } else {
        selectedBtn.classList.add('wrong');
        document.getElementById(correct).classList.add('correct');
        lives--;
        updateLives();
        triggerFeedback("Incorrecto", quizData[currentQuiz].info, false);
    }
});

function updateLives() {
    livesContainer.innerText = "❤️".repeat(lives) + "🖤".repeat(3 - lives);
}

function triggerFeedback(title, text, isCorrect) {
    const imageA = "correcto.jpg";
    const imageB = "incorrecto.png";
    const selectedImage = isCorrect ? imageA : imageB;

    setTimeout(() => {
        if (lives <= 0) {
            endGame(false);
        } else {
            showModal(title, text, selectedImage);
        }
    }, 1500); 
}

function showModal(title, text, imgSrc) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-text').innerText = text;
    
    const modalImg = document.getElementById('modal-img');
    modalImg.src = imgSrc;
    modalImg.style.display = "block";

    modal.style.display = "flex";
}

document.getElementById('next-btn').addEventListener('click', () => {
    modal.style.display = "none";
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        endGame(true);
    }
});

function endGame(win) {
    const quizContainer = document.getElementById('quiz');
    let finalMsg = "";
    let buttonText = "Reiniciar Juego";
    let action = "location.reload()";

    if (win) {

        localStorage.setItem('level1Completed', 'true');
        
        finalMsg = `¡Victoria! Nivel 2 Desbloqueado`;
        buttonText = "VOLVER AL MENU";
        action = "window.location.href='index.html'"; 
    } else {
        finalMsg = `Game Over :( Te quedaste sin vidas.`;
        buttonText = "REINTENTAR";
        action = "location.reload()";
    }
    
    quizContainer.innerHTML = `
        <div style="padding: 40px; text-align: center;">
            <h2 style="font-family: 'Press Start 2P', cursive; font-size: 16px;">${finalMsg}</h2>
            <button onclick="${action}" style="background:#ff4f81; color:white; border:none; padding:15px; border-radius:50px; cursor:pointer; font-family: 'Press Start 2P', cursive; font-size: 10px; margin-top: 20px; box-shadow: 0 5px 0 #d6336c;">
                ${buttonText}
            </button>
        </div>
    `;
}

const heartsContainer = document.querySelector(".hearts-bg");
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}
setInterval(createHeart, 300);