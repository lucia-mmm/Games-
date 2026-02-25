const photos = [
    { src: "file1.jpeg", year: 2023 },
    { src: "file2.jpeg", year: 2015 },
    { src: "file4.jpeg", year: 2025 },
    { src: "file5.jpeg", year: 2017 },
    { src: "file6.jpeg", year: 2024 },
    { src: "file7.jpeg", year: 2022 },
    { src: "file8.jpeg", year: 2016 },
     { src: "file9.jpeg", year: 2021 },
    { src: "file10.jpeg", year: 2018 },
    { src: "file11.jpeg", year: 2020 },
    { src: "file12.jpeg", year: 2019 }
];

let shuffled = [];
let currentIndex = 0;
let errors = 0;
const MAX_ERRORS = 3;

const timeline = document.getElementById("timeline");
const deck = document.getElementById("deck");
const livesDisplay = document.getElementById("lives");
const resetBtn = document.getElementById("reset-btn");

new Sortable(timeline, {
    animation: 200,
    group: "cards",
    onAdd: handleInsert,
    onUpdate: validateOrder
});

new Sortable(deck, {
    group: { name: "cards", pull: true, put: false },
    sort: false
});

function initGame() {
    shuffled = [...photos].sort(() => Math.random() - 0.5);
    currentIndex = 0;
    errors = 0;
    timeline.innerHTML = "";
    updateLivesUI();
    loadNextCard();
}

function loadNextCard() {
    deck.innerHTML = "";
    if (errors >= MAX_ERRORS) return;

    if (currentIndex >= shuffled.length) {
        showVictoryModal();
        return;
    }

    const card = createCard(shuffled[currentIndex]);
    deck.appendChild(card);
}

function showVictoryModal() {
    document.getElementById("victory-modal").style.display = "flex";

localStorage.setItem('level2Completed', 'true');
}

function createCard(data) {
    const div = document.createElement("div");
    div.className = "card";
    div.dataset.year = data.year;
    div.innerHTML = `<img src="${data.src}">`;
    return div;
}

function handleInsert() {
    currentIndex++;
    if (timeline.children.length >= 6) timeline.classList.add("compact");
    validateOrder();
    loadNextCard();
}

function validateOrder() {
    const cards = [...timeline.children];
    let hasCurrentError = false;

    cards.forEach((card, i) => {
        const currentYear = parseInt(card.dataset.year);
        const prevYear = i > 0 ? parseInt(cards[i - 1].dataset.year) : -Infinity;
        if (currentYear >= prevYear) {
            card.classList.remove("wrong");
            card.classList.add("correct");
        } else {
            card.classList.add("wrong");
            hasCurrentError = true;
        }
    });

    if (hasCurrentError) {
        errors++;
        updateLivesUI();
        if (errors >= MAX_ERRORS) gameOver();
    }
}

function showVictoryModal() {
    document.getElementById("victory-modal").style.display = "flex";
    localStorage.setItem('level2Completed', 'true');
    
}

function updateLivesUI() {
    const hearts = "❤️".repeat(Math.max(0, MAX_ERRORS - errors));
    const empty = "🖤".repeat(Math.min(MAX_ERRORS, errors));
    livesDisplay.innerHTML = hearts + empty;
}

function gameOver() {
    deck.innerHTML = "<h2 class='game-over-text'>¡Oh no! Te has quedado sin vidas 💔 </h2>";
    timeline.style.pointerEvents = "none";
    resetBtn.style.display = "inline-block";
}

function createHeart() {
    const heartsContainer = document.querySelector(".hearts-bg");
    if (!heartsContainer) return;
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
initGame();