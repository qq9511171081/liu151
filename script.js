const board = document.getElementById('board');
const scoreText = document.getElementById('score');
const timeText = document.getElementById('time');

let score = 0;
let currentMole;
let gameTime = 30;
let timer;
let moleTimer;

for (let i = 0; i < 9; i++) {
  const hole = document.createElement('div');
  hole.classList.add('hole');

  const mole = document.createElement('div');
  mole.classList.add('mole');

  mole.addEventListener('click', () => {
    if (mole === currentMole) {
      score++;
      scoreText.textContent = score;
      mole.classList.remove('up');
      currentMole = null;
    }
  });

  hole.appendChild(mole);
  board.appendChild(hole);
}

const moles = document.querySelectorAll('.mole');

function randomMole() {
  moles.forEach(mole => mole.classList.remove('up'));

  const index = Math.floor(Math.random() * moles.length);
  currentMole = moles[index];
  currentMole.classList.add('up');
}

function startGame() {
  score = 0;
  gameTime = 30;

  scoreText.textContent = score;
  timeText.textContent = gameTime;

  clearInterval(timer);
  clearInterval(moleTimer);

  moleTimer = setInterval(randomMole, 700);

  timer = setInterval(() => {
    gameTime--;
    timeText.textContent = gameTime;

    if (gameTime <= 0) {
      clearInterval(timer);
      clearInterval(moleTimer);

      moles.forEach(mole => mole.classList.remove('up'));

      alert(`遊戲結束！你的分數是 ${score}`);
    }
  }, 1000);
}
