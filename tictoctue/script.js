const gameBoard = document.getElementById('gameBoard');
const statusText = document.getElementById('statusText');
const restartBtn = document.getElementById('restartBtn');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;
let cells = [];

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];

function initGame() {
  gameBoard.innerHTML = "";
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  running = true;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;

  cells = [];

  for(let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", cellClicked);
    gameBoard.appendChild(cell);
    cells.push(cell);
  }
}

function cellClicked() {
  const index = this.dataset.index;
  if (board[index] !== "" || !running) return;

  board[index] = currentPlayer;
  this.textContent = currentPlayer;
  this.classList.add(currentPlayer);

  checkWinner();
}

function checkWinner() {
  let winnerFound = false;

  for (const condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");
      winnerFound = true;
      break;
    }
  }

  if (winnerFound) {
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    running = false;
  } else if (!board.includes("")) {
    statusText.textContent = "Draw!";
    running = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

restartBtn.addEventListener("click", initGame);
initGame();
