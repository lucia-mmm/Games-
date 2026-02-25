
const board = document.getElementById("game-board");
const keyboard = document.getElementById("keyboard");
const message = document.getElementById("message");

const WORD_LENGTH = 5;
const MAX_ATTEMPTS = 6;

const words = ["NIVEL", "LEJOS", "REINA", "FELIZ","FACIL", "LINDO", "PIXEL", "BRUNO" ];
let targetWord = words[Math.floor(Math.random() * words.length)];

let currentRow = 0;
let currentGuess = "";
let gameOver = false;
let currentBlur = 24;

function initGame() {
    board.innerHTML = "";
    keyboard.innerHTML = "";
    
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < WORD_LENGTH; j++) {
            const tile = document.createElement("div");
            tile.classList.add("tile");
            row.appendChild(tile);
        }
        board.appendChild(row);
    }

    const layout = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"],
        ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "←"]
    ];

    layout.forEach(rowKeys => {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add("keyboard-row");
        rowKeys.forEach(key => {
            const btn = document.createElement("button");
            btn.textContent = key;
            btn.classList.add("key");
            btn.dataset.key = key;
            if (key.length > 1) btn.classList.add("special-key");
            btn.onclick = () => handleKeyPress(key);
            rowDiv.appendChild(btn);
        });
        keyboard.appendChild(rowDiv);
    });
}

function handleKeyPress(key) {
    if (gameOver) return;

    if (key === "←" || key === "BACKSPACE") {
        currentGuess = currentGuess.slice(0, -1);
    } else if (key === "ENTER") {
        if (currentGuess.length === WORD_LENGTH) {
            checkGuess();
        } else {
            const row = board.children[currentRow];
            row.classList.add("shake");
            setTimeout(() => row.classList.remove("shake"), 500);
        }
    } else if (currentGuess.length < WORD_LENGTH && /^[A-ZÑ]$/.test(key)) {
        currentGuess += key;
    }
    updateBoardVisuals();
}

document.addEventListener("keydown", (e) => {
    let key = e.key.toUpperCase();
    if (key === "BACKSPACE") key = "←";
    handleKeyPress(key);
});

function updateBoardVisuals() {
    const row = board.children[currentRow];
    if (!row) return;
    for (let i = 0; i < WORD_LENGTH; i++) {
        row.children[i].textContent = currentGuess[i] || "";
    }
}

async function checkGuess() {
    const row = board.children[currentRow];
    const guessArr = currentGuess.split("");
    const targetArr = targetWord.split("");
    const results = Array(5).fill("absent");

    gameOver = true; 

    guessArr.forEach((l, i) => {
        if (l === targetArr[i]) {
            results[i] = "correct";
            targetArr[i] = null;
        }
    });

    guessArr.forEach((l, i) => {
        if (results[i] !== "correct" && targetArr.includes(l)) {
            results[i] = "present";
            targetArr[targetArr.indexOf(l)] = null;
        }
    });

    for (let i = 0; i < WORD_LENGTH; i++) {
        row.children[i].classList.add("flip");
        await new Promise(r => setTimeout(r, 150));
        row.children[i].classList.add(results[i]);
        updateKeyStatus(guessArr[i], results[i]);
        await new Promise(r => setTimeout(r, 150));
    }

    if (currentGuess === targetWord) {
        message.textContent = "✨ ¡PALABRA ENCONTRADA!";
        revealCardPart(targetWord);
        setTimeout(prepareNextWord, 2000);
    } else if (currentRow === MAX_ATTEMPTS - 1) {
        endGame(false);
    } else {
        currentRow++;
        currentGuess = "";
        gameOver = false;
    }
}

function updateKeyStatus(letter, status) {
    const btn = document.querySelector(`.key[data-key="${letter}"]`);
    if (!btn) return;
    if (status === "correct") btn.className = "key correct";
    else if (status === "present" && !btn.classList.contains("correct")) btn.className = "key present";
    else if (status === "absent" && !btn.classList.contains("correct") && !btn.classList.contains("present")) btn.className = "key absent";
}

function revealCardPart(word) {
    const card = document.getElementById("mysterious-card");
    const spans = document.querySelectorAll(".secret-word");
    
    spans.forEach(span => {
        if (span.dataset.word === word) span.classList.add("revealed");
    });

    currentBlur = Math.max(0, currentBlur - 3);
    card.style.filter = `blur(${currentBlur}px)`;

    const allRevealed = Array.from(spans).every(s => s.classList.contains("revealed"));
    
    if (allRevealed) {
        card.classList.remove("blurred");
        card.style.filter = "none";
        message.textContent = "¡CARTA COMPLETADA! 💌";
        
        setTimeout(() => {
            endGame(true);
        }, 5000);
    }
}

function endGame(win) {
 
    const gameSection = document.querySelector('.game-section');
    let finalMsg = "";
    let buttonText = "";
    let action = "";

    if (win) {
        localStorage.setItem('level3Completed', 'true'); 
        finalMsg = "¡Victoria! Nivel 4 Desbloqueado";
        buttonText = "VOLVER AL MENU";
        action = "window.location.href='index.html'";
    } else {
        finalMsg = "Game Over :( Te quedaste sin intentos.";
        buttonText = "REINTENTAR";
        action = "location.reload()";
    }
    
    gameSection.innerHTML = `
        <div style="padding: 40px; text-align: center; background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(10px); border-radius: 30px; border: 4px solid #ffffff; box-shadow: 0 10px 25px rgba(255, 77, 136, 0.2);">
            <h2 style="font-family: 'Press Start 2P', cursive; font-size: 16px; color: #ff4d88; line-height: 1.6; margin-bottom: 20px;">${finalMsg}</h2>
            <button onclick="${action}" style="background:#ff4f81; color:white; border:none; padding:15px; border-radius:50px; cursor:pointer; font-family: 'Press Start 2P', cursive; font-size: 10px; margin-top: 20px; box-shadow: 0 5px 0 #d6336c; transition: all 0.3s;">
                ${buttonText}
            </button>
        </div>
    `;
}

function prepareNextWord() {
    const pending = words.filter(w => !document.querySelector(`.secret-word[data-word="${w}"].revealed`));
    
    if (pending.length > 0) {
        targetWord = pending[Math.floor(Math.random() * pending.length)];
        currentRow = 0;
        currentGuess = "";
        gameOver = false;
        message.textContent = "";
        initGame(); 
    }
}

const heartsContainer = document.querySelector(".hearts-bg");
function createHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    heart.style.fontSize = 15 + Math.random() * 20 + "px";
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}

setInterval(() => {
    for (let i = 0; i < 3; i++) createHeart();
}, 250);

initGame();