window.addEventListener("DOMContentLoaded", () => {

showRulesOnce("tictactoe",
`TIC TAC TOE RULES:

- Choose X or O before starting
- X always starts first
- You play vs bot
- Win streak increases score
- First loss ends game`
);

let player = null;
let bot = null;

let board = Array(9).fill(null);
let gameStarted = false;
let gameState = "idle";
let currentTurn = "X";
let streak = 0;

const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");

function startGame(choice) {

    if (gameState === "playing") return;

    player = choice;
    bot = choice === "X" ? "O" : "X";

    gameStarted = true;
    gameState = "playing";
    streak = 0;

    resetBoard();

    currentTurn = "X";

    document.querySelectorAll(".choiceBtn")
        .forEach(b => b.style.display = "none");

    status.innerText = "You are " + player;

    if (player === "O") setTimeout(botMove, 500);
}

window.startGame = startGame; // IMPORTANT FIX

cells.forEach((cell, i) => {

    cell.addEventListener("click", () => {

        if (!gameStarted || gameState !== "playing") return;
        if (board[i]) return;
        if (currentTurn !== player) return;

        makeMove(i, player);

        if (checkWin(player)) {
            streak++;
            status.innerText = "Win streak: " + streak;
            updateScore("tictactoe", streak);
            resetBoard(true);
            return;
        }

        if (isDraw()) {
            resetBoard(true);
            return;
        }

        currentTurn = bot;
        setTimeout(botMove, 400);
    });
});

function botMove() {

    if (gameState !== "playing") return;

    const available = board
        .map((v,i)=> v ? null : i)
        .filter(v => v !== null);

    const move = available[Math.floor(Math.random() * available.length)];

    makeMove(move, bot);

    if (checkWin(bot)) {
        endGame();
        return;
    }

    if (isDraw()) {
        resetBoard(true);
        return;
    }

    currentTurn = player;
}

function makeMove(i, p) {
    board[i] = p;
    cells[i].innerText = p;
}

function checkWin(p) {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return wins.some(w => w.every(i => board[i] === p));
}

function isDraw() {
    return board.every(v => v);
}

function resetBoard() {
    board = Array(9).fill(null);
    cells.forEach(c => c.innerText = "");
    currentTurn = "X";
}

function endGame() {

    gameState = "idle";

    updateScore("tictactoe", streak);

    document.querySelectorAll(".choiceBtn")
        .forEach(b => b.style.display = "inline-block");

    status.innerText = "Game Over: " + streak;
}

});