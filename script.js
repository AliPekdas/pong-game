const gameBoard = document.getElementById("game-board");
const ctx = gameBoard.getContext("2d");
const scoreText = document.getElementById("score-text");
const resetButton = document.getElementById("reset-button");
const gameWidth = gameBoard.width;
const gameHeight = gameBoard.height;
const ballRadius = 6;
const paddleSpeed = 10;
let intervalID;
let ballX;
let ballY;
let ballXDirection;
let ballYDirection;
let ballSpeed;
let player1Score = 0;
let player2Score = 0;
let paddle1 = {
    width: 25,
    height: 60,
    x: 0,
    y: 0
};
let paddle2 = {
    width: 25,
    height: 60,
    x: gameWidth - 25,
    y: gameHeight - 60
}

gameStart();
window.addEventListener("keydown", changeDirection);
resetButton.addEventListener("click", resetGame);

// Functions
function drawPaddles() {
    ctx.fillStyle = "blue";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.fillRect(paddle1.x, paddle1.y, paddle1.width, paddle1.height);
    ctx.strokeRect(paddle1.x, paddle1.y, paddle1.width, paddle1.height);
    ctx.fillStyle = "red";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.fillRect(paddle2.x, paddle2.y, paddle2.width, paddle2.height);
    ctx.strokeRect(paddle2.x, paddle2.y, paddle2.width, paddle2.height);
};

function changeDirection(event) {
    const keyPressed = event.keyCode;
    const paddle1Up = 87;
    const paddle1Down = 83;
    const paddle2Up = 38;
    const paddle2Down = 40;

    switch (keyPressed) {
        case paddle1Up:
            if (paddle1.y > 0) {
                paddle1.y -= paddleSpeed;
            }
            break;
        case paddle1Down:
            if (paddle1.y < gameHeight - paddle1.height) {
                paddle1.y += paddleSpeed;
            }
            break;
        case paddle2Up:
            if (paddle2.y > 0) {
                paddle2.y -= paddleSpeed;
            }
            break;
        case paddle2Down:
            if (paddle2.y < gameHeight - paddle2.height) {
                paddle2.y += paddleSpeed;
            }
            break;
    }
};

function drawBall(ballX, ballY) {
    ctx.fillStyle = "yellow";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
};

function createBall() {
    ballX = gameWidth / 2;
    ballY = gameHeight / 2;
    ballSpeed = 1;
    if(Math.round(Math.random()) == 1) {
        ballXDirection = 1;
    } else {
        ballXDirection = -1;
    }
    if(Math.round(Math.random()) == 1) {
        ballYDirection = 1;
    } else {
        ballYDirection = -1;
    }
    drawBall(ballX, ballY);
};

function moveBall() {
    ballX += (ballSpeed * ballXDirection);
    ballY += (ballSpeed * ballYDirection);
};

function checkCollision() {
    if(ballY <= 0 + ballRadius || ballY >= gameHeight - ballRadius) {
        ballYDirection *= -1;
    }
    if(ballX <= 0 - ballRadius) {
        player2Score++;
        updateScore();
        createBall();
        return;
    }
    if(ballX >= gameWidth + ballRadius) {
        player1Score++;
        updateScore();
        createBall();
        return;
    }
    if(ballX <= (paddle1.x + paddle1.width + ballRadius)){
        if(paddle1.y < ballY && ballY < paddle1.y + paddle1.height) {
            ballX = paddle1.x + paddle1.width + ballRadius;
            ballXDirection *= -1;
            ballSpeed += 0.1;
        }
    }
    if(ballX >= (paddle2.x - ballRadius)) {
        if(paddle2.y < ballY && ballY < paddle2.y + paddle2.height) {
            ballX = paddle2.x - ballRadius;
            ballXDirection *= -1;
            ballSpeed += 0.1;
        }
    }
};

function clearBoard() {
    ctx.fillStyle = "lightgreen";
    ctx.fillRect(0, 0, gameWidth, gameHeight);
};

function updateScore() {
    scoreText.textContent = `${player1Score} : ${player2Score}`;
};

function nextTick() {
    intervalID = setTimeout(() => {
        clearBoard();
        drawPaddles();
        setTimeout(moveBall, 500);
        drawBall(ballX, ballY);
        checkCollision();
        nextTick();
    }, 10);
};

function gameStart() {
    createBall();
    nextTick();
};

function resetGame() {
    window.location.reload();
};