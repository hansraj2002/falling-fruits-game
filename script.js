const gameArea = document.getElementById('gameArea');
const basket = document.getElementById('basket');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const exitBtn = document.getElementById('exitBtn');

let basketX = 200;
let score = 0;
let lives = 3;
let fruits = [];
let gameInterval;

const fruitSymbols = ['🍎','🍌','🍇','🍒','🥑','🍉','🍋','🍓'];

function createFruit() {
  const fruit = document.createElement('div');
  fruit.classList.add('fruit');
  fruit.innerText = fruitSymbols[Math.floor(Math.random()*fruitSymbols.length)];
  fruit.style.left = Math.random() * (gameArea.offsetWidth - 30) + 'px';
  fruit.style.top = '0px';
  gameArea.appendChild(fruit);
  fruits.push(fruit);
}

function moveFruits() {
  fruits.forEach((fruit, index) => {
    let top = parseInt(fruit.style.top);
    top += 3;
    fruit.style.top = top + 'px';

    // Check collision with basket
    if(top + 30 >= gameArea.offsetHeight - 30 &&
       top + 30 <= gameArea.offsetHeight &&
       parseInt(fruit.style.left) + 30 > basketX &&
       parseInt(fruit.style.left) < basketX + 80) {
      score += 10;
      scoreDisplay.textContent = `Score: ${score}`;
      fruit.remove();
      fruits.splice(index, 1);
    }

    // Check if missed
    if(top >= gameArea.offsetHeight) {
      lives--;
      livesDisplay.textContent = `Lives: ${lives}`;
      fruit.remove();
      fruits.splice(index, 1);
      if(lives <= 0) endGame();
    }
  });
}

function gameLoop() {
  if(Math.random() < 0.05) createFruit();
  moveFruits();
}

function endGame() {
  clearInterval(gameInterval);
  alert(`Game Over! Your score: ${score}`);
  fruits.forEach(f => f.remove());
  fruits = [];
  score = 0;
  lives = 3;
  scoreDisplay.textContent = `Score: ${score}`;
  livesDisplay.textContent = `Lives: ${lives}`;
  startGame();
}

function startGame() {
  gameInterval = setInterval(gameLoop, 20);
}

document.addEventListener('keydown', (e) => {
  if(e.key === "ArrowLeft") {
    basketX = Math.max(0, basketX - 20);
  } else if(e.key === "ArrowRight") {
    basketX = Math.min(gameArea.offsetWidth - 80, basketX + 20);
  }
  basket.style.left = basketX + 'px';
});

// Exit Fullscreen Button
exitBtn.addEventListener('click', () => {
  if (document.exitFullscreen) document.exitFullscreen();
});

// Double click to fullscreen
document.querySelector('.game-container').addEventListener('dblclick', () => {
  const elem = document.querySelector('.game-container');
  if (elem.requestFullscreen) elem.requestFullscreen();
});

startGame();
