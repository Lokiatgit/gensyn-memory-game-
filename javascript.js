let images = [
    "img1.jpg","img1.jpg",
    "img2.jpg","img2.jpg",
    "img3.jpg","img3.jpg",
    "img4.jpg","img4.jpg",
    "img5.jpg","img5.jpg",
    "img6.jpg","img6.jpg"
];

let firstCard = null;
let moves = 0;
let matches = 0;
let lock = false;

const board = document.getElementById("gameBoard");
const movesSpan = document.getElementById("moves");
const matchesSpan = document.getElementById("matches");
const clickSound = document.getElementById("clickSound");

document.getElementById("resetBtn").onclick = resetGame;

startGame();

function startGame() {
    board.innerHTML = "";
    moves = 0;
    matches = 0;
    firstCard = null;
    lock = false;

    movesSpan.textContent = moves;
    matchesSpan.textContent = matches;

    images.sort(() => Math.random() - 0.5);

    images.forEach(src => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = src;

        card.innerHTML = `
            <div class="front">?</div>
            <div class="back"><img src="${src}" width="80"></div>
        `;

        card.onclick = () => flipCard(card);
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lock || card.classList.contains("flipped")) return;

    clickSound.play();

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    moves++;
    movesSpan.textContent = moves;

    if (firstCard.dataset.value === card.dataset.value) {
        matches++;
        matchesSpan.textContent = matches;
        firstCard = null;

        if (matches === images.length / 2) {
            setTimeout(() => alert("🎉 You Win! Moves: " + moves), 300);
        }
    } else {
        lock = true;
        setTimeout(() => {
            card.classList.remove("flipped");
            firstCard.classList.remove("flipped");
            firstCard = null;
            lock = false;
        }, 900);
    }
}

function resetGame() {
    startGame();
}
