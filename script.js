const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const resetScoresBtn = document.getElementById("reset-scores-btn");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawEl = document.getElementById("score-draw");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;

let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function updateStatus(message) {
  statusEl.textContent = message;
}

function renderCell(index, player) {
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus(`Player ${currentPlayer}'s turn`);
}

function checkWin() {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function checkDraw() {
  return board.every((cell) => cell !== null);
}

function highlightWinningCells(combo) {
  combo.forEach((index) => {
    cells[index].classList.add("winning");
  });
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index] !== null) {
    return;
  }

  board[index] = currentPlayer;
  renderCell(index, currentPlayer);

  const winningCombo = checkWin();
  if (winningCombo) {
    highlightWinningCells(winningCombo);
    scores[currentPlayer] += 1;
    updateScoreboard();
    updateStatus(`Player ${currentPlayer} wins!`);
    gameActive = false;
    return;
  }

  if (checkDraw()) {
    scores.draw += 1;
    updateScoreboard();
    updateStatus("It's a draw!");
    gameActive = false;
    return;
  }

  switchPlayer();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}

function restartRound() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winning");
  });

  updateStatus("Player X's turn");
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartRound();
}

restartBtn.addEventListener("click", restartRound);
resetScoresBtn.addEventListener("click", resetScores);