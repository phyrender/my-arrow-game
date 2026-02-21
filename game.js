const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

// 自适应画布
canvas.width = 400;
canvas.height = 600;

let score = 0;
let gameActive = true;

const player = {
    x: 180,
    y: 530,
    w: 40,
    h: 40,
    color: '#3498db',
    speed: 7
};

const enemies = [];
const enemySpeed = 4;

// 按键控制
let keys = {};
window.addEventListener('keydown', e => keys[e.code] = true);
window.addEventListener('keyup', e => keys[e.code] = false);

function spawnEnemy() {
    const size = Math.random() * (60 - 20) + 20;
    enemies.push({
        x: Math.random() * (canvas.width - size),
        y: -size,
        w: size,
        h: size,
        color: '#e74c3c'
    });
}

function update() {
    if (!gameActive) return;

    // 玩家移动
    if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
    if (keys['ArrowRight'] && player.x < canvas.width - player.w) player.x += player.speed;

    // 敌人逻辑
    if (Math.random() < 0.05) spawnEnemy();

    enemies.forEach((enemy, index) => {
        enemy.y += enemySpeed + (score / 10); // 随得分增加难度

        // 碰撞检测
        if (player.x < enemy.x + enemy.w &&
            player.x + player.w > enemy.x &&
            player.y < enemy.y + enemy.h &&
            player.y + player.h > enemy.y) {
            gameOver();
        }

        // 计分
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            score++;
            scoreElement.innerText = `得分: ${score}`;
        }
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 画玩家
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.w, player.h);

    // 画敌人
    enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
    });

    if (gameActive) requestAnimationFrame(() => {
        update();
        draw();
    });
}

function gameOver() {
    gameActive = false;
    alert(`游戏结束！你的得分是: ${score}`);
    location.reload(); 
}

draw();