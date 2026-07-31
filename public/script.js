const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
const canvasSize = 480;
const cols = canvasSize / box;
const rows = canvasSize / box;

let score = 0;
let highScore = 0;
let snake = [];
let food = {};
let d = "RIGHT";
let gameInterval;
let isGameRunning = false;

// Safe Audio Initializer
const eatSound = new Audio('sounds/eat.mp3');
const overSound = new Audio('sounds/gameover.mp3');

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    let key = event.keyCode;
    if (key == 37 && d != "RIGHT") d = "LEFT";
    else if (key == 38 && d != "DOWN") d = "UP";
    else if (key == 39 && d != "LEFT") d = "RIGHT";
    else if (key == 40 && d != "UP") d = "DOWN";
}

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * cols) * box,
        y: Math.floor(Math.random() * rows) * box
    };
}

async function fetchInitialData() {
    try {
        const res = await fetch('/api/game');
        const data = await res.json();
        highScore = data.highScore;
        document.getElementById("highScore").innerText = highScore;
    } catch (e) {
        console.log("Backend offline or error");
    }
}

function startNewGame() {
    score = 0;
    document.getElementById("score").innerText = score;
    snake = [
        { x: 5 * box, y: 10 * box },
        { x: 4 * box, y: 10 * box },
        { x: 3 * box, y: 10 * box }
    ];
    d = "RIGHT";
    spawnFood();
    
    document.getElementById("overlayScreen").classList.add("hidden");
    
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(drawGame, 120);
    isGameRunning = true;
}

function drawGame() {
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw Food
    ctx.fillStyle = "#ff0055";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#ff0055";
    ctx.fillRect(food.x + 2, food.y + 2, box - 4, box - 4);
    ctx.shadowBlur = 0;

    // Draw Snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#00ffcc" : "#00b386";
        ctx.shadowBlur = (i === 0) ? 10 : 0;
        ctx.shadowColor = "#00ffcc";
        ctx.fillRect(snake[i].x + 1, snake[i].y + 1, box - 2, box - 2);
    }
    ctx.shadowBlur = 0;

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d === "LEFT") snakeX -= box;
    if (d === "UP") snakeY -= box;
    if (d === "RIGHT") snakeX += box;
    if (d === "DOWN") snakeY += box;

    // Eat Food Logic + Sound Play
    if (snakeX === food.x && snakeY === food.y) {
        score += 10;
        document.getElementById("score").innerText = score;
        
        // Play Eat Sound safely
        eatSound.currentTime = 0;
        eatSound.play().catch(err => console.log("Audio play blocked by browser"));

        spawnFood();
    } else {
        snake.pop();
    }

    let newHead = { x: snakeX, y: snakeY };

    // Game Over Check + Sound Play
    if (snakeX < 0 || snakeX >= canvasSize || snakeY < 0 || snakeY >= canvasSize || checkCollision(newHead, snake)) {
        clearInterval(gameInterval);
        isGameRunning = false;
        
        // Play Game Over Sound safely
        overSound.currentTime = 0;
        overSound.play().catch(err => console.log("Audio play blocked by browser"));

        let overlay = document.getElementById("overlayScreen");
        document.getElementById("overlayTitle").innerText = "GAME OVER";
        document.getElementById("overlaySub").innerText = `Final Score: ${score} - Click New Game`;
        overlay.classList.remove("hidden");
        
        saveGameToServerAutomatic();
        return;
    }

    snake.unshift(newHead);
}

function checkCollision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) return true;
    }
    return false;
}

async function saveGameToServer() {
    if (!isGameRunning) {
        alert("Start the game first to save!");
        return;
    }
    try {
        const res = await fetch('/api/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ score: score, length: snake.length })
        });
        const data = await res.json();
        alert(data.message);
    } catch (e) {
        alert("Error connecting to server!");
    }
}

async function saveGameToServerAutomatic() {
    try {
        await fetch('/api/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ score: score, length: snake.length })
        });
        fetchInitialData();
    } catch (e) {}
}

async function loadGameFromServer() {
    try {
        const res = await fetch('/api/load');
        const data = await res.json();
        if (data.score > 0 || data.length >= 3) {
            score = data.score;
            document.getElementById("score").innerText = score;
            alert(`Game Loaded Successfully! Score: ${data.score}`);
        } else {
            alert("No saved game found on server!");
        }
    } catch (e) {
        alert("Could not load game from server.");
    }
}

function quitGame() {
    if (confirm("Are you sure you want to quit the game?")) {
        document.getElementById("overlayScreen").classList.remove("hidden");
        document.getElementById("overlayTitle").innerText = "GAME CLOSED";
        document.getElementById("overlaySub").innerText = "You can close this tab safely.";
        if (gameInterval) clearInterval(gameInterval);
    }
}

fetchInitialData();