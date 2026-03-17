const gameBoard = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');

// icons
const icons = ["🍎", "🍌", "🍇", "🍒", "🍍", "🥑", "🍓", "🍉"];
let cards = [...icons, ...icons];

// score display
const scoreDisplay = document.createElement("p");
document.body.insertBefore(scoreDisplay, gameBoard);

// game state
let flippedCards = [];
let lockBoard = false;
let attempts = 0;

// Fisher-Yates shuffle
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// update score
function updateScore() {
    scoreDisplay.textContent = `Attempts: ${attempts}`;
}

// create board
function createBoard() {
    gameBoard.innerHTML = "";

    shuffle(cards).forEach(icon => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.textContent = icon;
        card.dataset.icon = icon;

        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
    });
}

// flip logic
function flipCard() {
    if (lockBoard || this.classList.contains("flipped") || flippedCards.includes(this)) return;

    this.classList.add("flipped");
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

// check match
function checkMatch() {
    const [card1, card2] = flippedCards;

    attempts++;
    updateScore();

    if (card1.dataset.icon === card2.dataset.icon) {
        card1.removeEventListener("click", flipCard);
        card2.removeEventListener("click", flipCard);
        flippedCards = [];
        checkWin();
    } else {
        lockBoard = true;

        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");

            flippedCards = [];
            lockBoard = false;
        }, 1000);
    }
}

// restart
restartBtn.addEventListener("click", () => {
    attempts = 0;
    flippedCards = [];
    lockBoard = false;

    updateScore();
    createBoard();
});

// win detection
function checkWin() {
    const allFlipped = [...document.querySelectorAll(".card")]
        .every(card => card.classList.contains("flipped"));

    if (allFlipped) {
        setTimeout(() => {
            alert(`Congratulations! You won in ${attempts} attempts!`);
        }, 300);
    }
}

// start game
updateScore();
createBoard();