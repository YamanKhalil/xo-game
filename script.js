const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const resetScoresBtn = document.getElementById("reset-scores-btn");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");
const scoreCardX = document.getElementById("score-card-x");
const scoreCardO = document.getElementById("score-card-o");
const roundNumberEl = document.getElementById("round-number");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;
let roundNumber = 1;

let scores = { X: 0, O: 0, draw: 0 };

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function updateStatus(message) {
  statusEl.textContent = message;
}

function updateTurnIndicator() {
  scoreCardX.classList.toggle("active", gameActive && currentPlayer === "X");
  scoreCardO.classList.toggle("active", gameActive && currentPlayer === "O");
}

function renderCell(index, player) {
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
  cell.disabled = true;
  cell.setAttribute("aria-label", `Cell ${index + 1}, ${player}`);
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s turn`);
  updateTurnIndicator();
}

function checkWin() {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return combo;
  }
  return null;
}

function finishRound(message) {
  gameActive = false;
  updateStatus(message);
  cells.forEach((cell) => { cell.disabled = true; });
  updateTurnIndicator();
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  if (!gameActive || board[index] !== null) return;

  board[index] = currentPlayer;
  renderCell(index, currentPlayer);

  const winningCombo = checkWin();
  if (winningCombo) {
    winningCombo.forEach((winningIndex) => cells[winningIndex].classList.add("winning"));
    scores[currentPlayer] += 1;
    updateScoreboard();
    finishRound(`Player ${currentPlayer} wins! 🎉`);
    return;
  }

  if (board.every((value) => value !== null)) {
    scores.draw += 1;
    updateScoreboard();
    finishRound("It's a draw! Good game.");
    return;
  }

  switchPlayer();
}

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}

function restartRound() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameActive = true;
  roundNumber += 1;
  roundNumberEl.textContent = roundNumber;

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winning");
    cell.setAttribute("aria-label", `Cell ${index + 1}`);
  });

  updateStatus("Player X's turn");
  updateTurnIndicator();
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  roundNumber = 0;
  updateScoreboard();
  restartRound();
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartRound);
resetScoresBtn.addEventListener("click", resetScores);

updateTurnIndicator();
