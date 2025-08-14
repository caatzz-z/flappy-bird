const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreEl = document.getElementById("score");

let bird = { x: 50, y: 300, width: 40, height: 30, velocity: 0 };
const gravity = 0.5;
const jump = -8;

let pipes = [];
const pipeWidth = 60;
const pipeGap = 150;
let pipeSpeed = 2;

let score = 0;
let gameInterval;
let paused = false;

const birdImg = new Image();
birdImg.src = "images/flappy-bird.png";

const pipeImg = new Image();
pipeImg.src = "images/flappybird-pipe.png";

const bottomBgImg = new Image();
bottomBgImg.src = "images/bottom-background.png";

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") bird.velocity = jump;
});

startBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", restartGame);

function startGame() {
  if (!gameInterval) {
    gameInterval = setInterval(gameLoop, 20);
  }
}

function togglePause() {
  paused = !paused;
}

function restartGame() {
  bird = { x: 50, y: 300, width: 40, height: 30, velocity: 0 };
  pipes = [];
  score = 0;
  scoreEl.innerText = "Score: 0";
  if (!gameInterval) gameInterval = setInterval(gameLoop, 20);
}

function spawnPipe() {
  const topHeight = Math.floor(Math.random() * 250) + 50;
  const bottomHeight = canvas.height - topHeight - pipeGap;
  pipes.push({
    x: canvas.width,
    topHeight,
    bottomHeight,
  });
}

function gameLoop() {
  if (paused) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  bird.velocity += gravity;
  bird.y += bird.velocity;

  ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

  if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 200) {
    spawnPipe();
  }

  for (let i = 0; i < pipes.length; i++) {
    let p = pipes[i];
    p.x -= pipeSpeed;

    ctx.save();
    ctx.translate(p.x + pipeWidth / 2, p.topHeight / 2);
    ctx.rotate(Math.PI);
    ctx.drawImage(
      pipeImg,
      -pipeWidth / 2,
      -p.topHeight / 2,
      pipeWidth,
      p.topHeight
    );
    ctx.restore();

    ctx.drawImage(
      pipeImg,
      p.x,
      canvas.height - p.bottomHeight,
      pipeWidth,
      p.bottomHeight
    );

    if (
      bird.x < p.x + pipeWidth &&
      bird.x + bird.width > p.x &&
      (bird.y < p.topHeight ||
        bird.y + bird.height > canvas.height - p.bottomHeight)
    ) {
      restartGame();
    }

    if (p.x + pipeWidth === bird.x) {
      score++;
      scoreEl.innerText = "Score: " + score;
    }
  }

  ctx.drawImage(bottomBgImg, 0, canvas.height - 50, canvas.width, 50);

  if (bird.y + bird.height > canvas.height || bird.y < 0) {
    restartGame();
  }
}
