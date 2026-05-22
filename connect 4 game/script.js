const rows = 6;
const cols = 7;
let currentPlayer = 1;
let board = [];
let gameActive = true;
let score1 = 0;
let score2 = 0;

const boardElement = document.getElementById("board");
const turnDisplay = document.getElementById("turn");
const popup = document.getElementById("popup");
const winnerText = document.getElementById("winner-text");
const score1Display = document.getElementById("score1");
const score2Display = document.getElementById("score2");

function createBoard() {
  board = [];
  boardElement.innerHTML = "";
  for (let r = 0; r < rows; r++) {
    board[r] = [];
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = r;
      cell.dataset.col = c;
      board[r][c] = 0;
      boardElement.appendChild(cell);
    }
  }
  document.querySelectorAll(".cell").forEach(cell =>
    cell.addEventListener("click", handleClick)
  );
}

function handleClick(e) {
  if (!gameActive) return;

  const col = parseInt(e.target.dataset.col);
  for (let r = rows - 1; r >= 0; r--) {
    if (board[r][col] === 0) {
      board[r][col] = currentPlayer;
      const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${col}"]`);
      cell.classList.add(currentPlayer === 1 ? "red" : "yellow");

      if (checkWin(r, col)) {
        gameActive = false;
        showWin(currentPlayer);
        if (currentPlayer === 1) score1++; else score2++;
        updateScores();
        return;
      }

      currentPlayer = currentPlayer === 1 ? 2 : 1;
      turnDisplay.textContent =` Player ${currentPlayer}'s Turn`;
      return;
    }
  }
}

function checkWin(row, col) {
  return (
    checkDirection(row, col, 0, 1) || // horizontal
    checkDirection(row, col, 1, 0) || // vertical
    checkDirection(row, col, 1, 1) || // diagonal right-down
    checkDirection(row, col, 1, -1)   // diagonal left-down
  );
}

function checkDirection(row, col, rowDir, colDir) {
  let count = 1;
  count += countInDirection(row, col, rowDir, colDir);
  count += countInDirection(row, col, -rowDir, -colDir);
  return count >= 4;
}

function countInDirection(row, col, rowDir, colDir) {
  let r = row + rowDir;
  let c = col + colDir;
  let count = 0;
  while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === currentPlayer) {
    count++;
    r += rowDir;
    c += colDir;
  }
  return count;
}

function showWin(player) {
  winnerText.textContent =` 🏆 Player ${player} Wins! 🎉`;
  popup.style.display = "flex";
}

function closePopup() {
  popup.style.display = "none";
  startNewGame();
}

function startNewGame() {
  currentPlayer = 1;
  gameActive = true;
  turnDisplay.textContent =` Player 1's Turn`;
  createBoard();
}

function resetScores() {
  score1 = 0;
  score2 = 0;
  updateScores();
}

function updateScores() {
  score1Display.textContent = score1;
  score2Display.textContent = score2;
}

// Initialize on load
createBoard();