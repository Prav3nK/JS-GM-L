///  make the game little bit more stable and also 
// improve the control of dashes and ball already fall...
// give some time to stat the game.... also put the start button as well.. to start the game...

//above are the improvement need to be implemented 

// also make / improve the user interface of the application and make sure it should fit perfectly... and light background..



// Basic Game Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game Variables
let gameRunning = true;
let score = 0;

// Player Object
const player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 30,
    width: 50,
    height: 20,
    speed: 8,
    color: '#4ecca3'
};

// Ball Object
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    speedX: 5,
    speedY: 5,
    color: '#f8b500'
};

// 
// Input Handling
const keys = {};
window.addEventListener('keydown', (e) => keys[e.key] = true);
window.addEventListener('keyup', (e) => keys[e.key] = false);

// Game Functions
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawBall() {
    ctx.fillStyle = ball.color;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
}

function updatePlayer() {
    if (keys['ArrowLeft'] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] && player.x + player.width < canvas.width) {
        player.x += player.speed;
    }
}

function updateBall() {
    ball.x += ball.speedX;
    ball.y += ball.speedY;
    
    // Wall collision
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.speedX = -ball.speedX;
    }
    if (ball.y - ball.radius < 0) {
        ball.speedY = -ball.speedY;
    }
    
    // Player collision
    if (ball.y + ball.radius > player.y && 
        ball.x > player.x && 
        ball.x < player.x + player.width) {
        ball.speedY = -ball.speedY;
        score += 10;
    }
    
    // Game over condition
    if (ball.y + ball.radius > canvas.height) {
        gameRunning = false;
        ctx.fillStyle = 'white';
        ctx.font = '48px Arial';
        ctx.fillText('GAME OVER', canvas.width/2 - 120, canvas.height/2);
    }
}

function drawScore() {
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 10, 30);
}

// Main Game Loop
function gameLoop() {
    // Clear canvas
    ctx.fillStyle = '#16213e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (gameRunning) {
        updatePlayer();
        updateBall();
        drawPlayer();
        drawBall();
        drawScore();
        requestAnimationFrame(gameLoop);
    }
}

// Start the game
gameLoop();