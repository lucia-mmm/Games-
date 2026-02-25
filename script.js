document.addEventListener("DOMContentLoaded", () => {
    
    unlockLevel(1);

    if (localStorage.getItem('level1Completed') === 'true') {
        unlockLevel(2);
    }

    if (localStorage.getItem('level2Completed') === 'true') {
        unlockLevel(3);
    }

    if (localStorage.getItem('level3Completed') === 'true') {
        unlockLevel(4);
    }

if (localStorage.getItem('level4Completed') === 'true') {
    const lvl4Card = document.getElementById('lvl4');
    if (lvl4Card) {
        lvl4Card.classList.add('completed'); 
        const lockIcon = lvl4Card.querySelector('.lock');
        if (lockIcon) lockIcon.innerText = "✅";
    }
}

    updateGlobalProgressBar();
});


function scrollToLevels() {
    const levelsSection = document.getElementById("levels");
    if (levelsSection) {
        levelsSection.scrollIntoView({ behavior: "smooth" });
    }
}

function unlockLevel(num) {
    const currentLvl = document.getElementById(`lvl${num}`);
    const currentLink = document.getElementById(`link${num}`);
    
    if (currentLvl && currentLink) {
       
        currentLvl.classList.remove("locked");
        currentLvl.classList.add("unlocked");
        currentLink.classList.remove("disabled");

        if (localStorage.getItem(`level${num}Completed`) === 'true') {
            const lockElement = currentLvl.querySelector('.lock');
            if (lockElement) lockElement.innerText = "✅";
        }
    }
}

function updateProgressBar() {
    const bar = document.getElementById("progress-bar");
    if (!bar) return;

    const levels = [
        localStorage.getItem('level1Completed'),
        localStorage.getItem('level2Completed'),
        localStorage.getItem('level3Completed'),
        localStorage.getItem('level4Completed')
    ];

    const completedCount = levels.filter(status => status === 'true').length;
    const totalLevels = 4;
    const percentage = (completedCount / totalLevels) * 100;
    
    setTimeout(() => {
        bar.style.width = percentage + "%";
    }, 500);
}

document.addEventListener("DOMContentLoaded", () => {
    updateProgressBar();
});

const heartsContainer = document.querySelector(".hearts-bg");

function createHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖"; 
   
    heart.style.left = Math.random() * 100 + "vw";
    
    const duration = 4 + Math.random() * 4;
    heart.style.animationDuration = duration + "s";
    
    heart.style.fontSize = 15 + Math.random() * 20 + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(() => {
    for (let i = 0; i < 2; i++) {
        createHeart();
    }
}, 400);

function resetProgress() {
    if (confirm("¿Seguro que quieres borrar todo tu progreso?")) {
        localStorage.clear();
        location.reload();
    }
}