const board = document.getElementById("game-board");
const resetBtn = document.getElementById("resetBtn");

// 13 fruits
let fruits = ['🍎','🍌','🍒','🍇','🍉','🥝','🍍','🍑','🍓','🍊','🥭','🍐','🥥'];
let gameCards = [];
let flippedCards = [];
let matchedCards = [];

function initGame() {
  board.innerHTML = "";

  // Duplicate fruits to create pairs
  gameCards = [...fruits, ...fruits];

  // Shuffle cards
  gameCards.sort(() => Math.random() - 0.5);

  // Trim to 25 cards
  gameCards = gameCards.slice(0, 25);

  // Create card elements
  gameCards.forEach((symbol, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.textContent = "";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });

  flippedCards = [];
  matchedCards = [];
}

function flipCard(e) {
  const card = e.target;
  if (
    flippedCards.length < 2 &&
    !card.classList.contains("flipped") &&
    !card.classList.contains("matched")
  ) {
    card.classList.add("flipped");
    card.textContent = card.dataset.symbol;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      checkMatch();
    }
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.symbol === card2.dataset.symbol) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matchedCards.push(card1, card2);
    flippedCards = [];

    if (matchedCards.length === gameCards.length - 1) {
      setTimeout(() => alert("Congratulations! You found all pairs!"), 300);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      card1.textContent = "";
      card2.textContent = "";
      flippedCards = [];
    }, 1000);
  }
}

resetBtn.addEventListener("click", initGame);
initGame();
