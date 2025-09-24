const gameArea = document.querySelector('.gameArea');
const score = document.querySelector('.score');
const startScreen = document.querySelector('.startScreen');
let player = { speed: 5, score: 0 };

let keys = { ArrowUp: false, ArrowDown: false, ArrowRight: false, ArrowLeft: false };

startScreen.addEventListener('click', start);

document.addEventListener('keydown', (e) => {
  keys[e.key] = true;
});
document.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

function start() {
  startScreen.classList.add('hide');
  gameArea.innerHTML = '';
  player.start = true;
  player.score = 0;

  // create road lines
  for (let x = 0; x < 5; x++) {
    let roadLine = document.createElement('div');
    roadLine.setAttribute('class', 'line');
    roadLine.y = x * 150;
    roadLine.style.top = roadLine.y + 'px';
    gameArea.appendChild(roadLine);
  }

  // create player car
  let car = document.createElement('div');
  car.setAttribute('class', 'car');
  gameArea.appendChild(car);
  player.x = car.offsetLeft;
  player.y = car.offsetTop;
  player.car = car;

  // create enemy cars
  for (let x = 0; x < 3; x++) {
    let enemyCar = document.createElement('div');
    enemyCar.setAttribute('class', 'enemy');
    enemyCar.y = ((x + 1) * 350) * -1;
    enemyCar.style.top = enemyCar.y + 'px';
    enemyCar.style.left = Math.floor(Math.random() * 350) + 'px';
    gameArea.appendChild(enemyCar);
  }

  window.requestAnimationFrame(playGame);
}

function playGame() {
  let car = player.car;
  let road = gameArea.getBoundingClientRect();

  if (player.start) {
    moveLines();
    moveEnemy(car);

    if (keys.ArrowUp && player.y > road.top + 70) { player.y -= player.speed; }
    if (keys.ArrowDown && player.y < (road.bottom - 100)) { player.y += player.speed; }
    if (keys.ArrowLeft && player.x > 0) { player.x -= player.speed; }
    if (keys.ArrowRight && player.x < (road.width - 50)) { player.x += player.speed; }

    car.style.top = player.y + 'px';
    car.style.left = player.x + 'px';

    player.score++;
    score.innerText = "Score: " + player.score;

    window.requestAnimationFrame(playGame);
  }
}

function moveLines() {
  let lines = document.querySelectorAll('.line');
  lines.forEach(function (item) {
    if (item.y >= 600) { item.y -= 750; }
    item.y += player.speed;
    item.style.top = item.y + 'px';
  });
}

function moveEnemy(car) {
  let enemies = document.querySelectorAll('.enemy');
  enemies.forEach(function (item) {
    if (isCollide(car, item)) {
      endGame();
    }
    if (item.y >= 600) {
      item.y = -200;
      item.style.left = Math.floor(Math.random() * 350) + 'px';
    }
    item.y += player.speed;
    item.style.top = item.y + 'px';
  });
}

function isCollide(a, b) {
  let aRect = a.getBoundingClientRect();
  let bRect = b.getBoundingClientRect();
  return !(
    (aRect.top > bRect.bottom) ||
    (aRect.bottom < bRect.top) ||
    (aRect.right < bRect.left) ||
    (aRect.left > bRect.right)
  );
}

function endGame() {
  player.start = false;
  startScreen.classList.remove('hide');
  startScreen.innerHTML = "Game Over<br>Score: " + player.score + "<br>Click to Restart";
}