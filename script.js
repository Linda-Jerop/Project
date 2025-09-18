// const board = document.getElementById('board');
// const statusText = document.getElementById('status');
// const restartBtn = document.getElementById('restartBtn');

// let currentPlayer = 'X';
// let gameBoard = ["", "", "", "", "", "", "", "", ""];
// let gameActive = true;

// const winningCombos = [
//   [0,1,2,3], [4,5,6,7], [8,9,10,11], [12,13,14,15] // rows
//   [0,4,8,12], [1,5,9,13], [2,6,10,14], [3,7,11,15] // cols
//   [0,5,10,15], [3,6,9,12],           // diagonals
// ];

// function handleCellClick(e) {
//   const index = e.target.getAttribute('data-index');

//   if (!gameBoard[index] && gameActive) {
//     gameBoard[index] = currentPlayer;
//     e.target.textContent = currentPlayer;

//     if (checkWinner()) {
//       statusText.textContent = `Player ${currentPlayer} wins!`;
//       gameActive = false;
//     } else if (!gameBoard.includes("")) {
//       statusText.textContent = "It's a draw!";
//       gameActive = false;
//     } else {
//       currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//       statusText.textContent = `Current Turn: ${currentPlayer}`;
//     }
//   }
// }

// function checkWinner() {
//   return winningCombos.some(combo => {
//     const [a, b, c] = combo;
//     return gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c] && gameboard[c] === gameboard[d];
//   });
// }

// function restartGame() {
//   gameBoard = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
//   currentPlayer = 'X';
//   gameActive = true;
//   statusText.textContent = `Current Turn: ${currentPlayer}`;
//   renderBoard();
// }

// function renderBoard() {
//   board.innerHTML = "";
//   gameBoard.forEach((cell, index) => {
//     const cellDiv = document.createElement('div');
//     cellDiv.classList.add('cell');
//     cellDiv.setAttribute('data-index', index);
//     cellDiv.textContent = cell;
//     cellDiv.addEventListener('click', handleCellClick);
//     board.appendChild(cellDiv);
//   });
// }

// restartBtn.addEventListener('click', restartGame);

// // Initial render
// renderBoard();


// const board = document.getElementById('board');
// const statusText = document.getElementById('status');
// const restartBtn = document.getElementById('restartBtn');

// let currentPlayer = 'X';
// let gameBoard = Array(16).fill(""); // 16 cells for 4x4
// let gameActive = true;

// const winningCombos = [
//   // rows
//   [0, 1, 2, 3],
//   [4, 5, 6, 7],
//   [8, 9, 10, 11],
//   [12, 13, 14, 15],
//   // cols
//   [0, 4, 8, 12],
//   [1, 5, 9, 13],
//   [2, 6, 10, 14],
//   [3, 7, 11, 15],
//   // diagonals
//   [0, 5, 10, 15],
//   [3, 6, 9, 12],
// ];

// function handleCellClick(e) {
//   const index = e.target.getAttribute('data-index');

//   if (!gameBoard[index] && gameActive) {
//     gameBoard[index] = currentPlayer;
//     e.target.textContent = currentPlayer;

//     if (checkWinner()) {
//       statusText.textContent = `Player ${currentPlayer} wins!`;
//       gameActive = false;
//     } else if (!gameBoard.includes("")) {
//       statusText.textContent = "It's a draw!";
//       gameActive = false;
//     } else {
//       currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//       statusText.textContent = `Current Turn: ${currentPlayer}`;
//     }
//   }
// }

// function checkWinner() {
//   return winningCombos.some(combo => {
//     const [a, b, c, d] = combo;
//     return (
//       gameBoard[a] &&
//       gameBoard[a] === gameBoard[b] &&
//       gameBoard[a] === gameBoard[c] &&
//       gameBoard[a] === gameBoard[d]
//     );
//   });
// }

// function restartGame() {
//   gameBoard = Array(16).fill("");
//   currentPlayer = 'X';
//   gameActive = true;
//   statusText.textContent = `Current Turn: ${currentPlayer}`;
//   renderBoard();
// }

// function renderBoard() {
//   board.innerHTML = "";
//   gameBoard.forEach((cell, index) => {
//     const cellDiv = document.createElement('div');
//     cellDiv.classList.add('cell');
//     cellDiv.setAttribute('data-index', index);
//     cellDiv.textContent = cell;
//     cellDiv.addEventListener('click', handleCellClick);
//     board.appendChild(cellDiv);
//   });
// }

// restartBtn.addEventListener('click', restartGame);

// // Initial render
// renderBoard();

// const board = document.getElementById('board');
// const statusText = document.getElementById('status');
// const restartBtn = document.getElementById('restartBtn');

// let currentPlayer = 'X';
// let gameBoard = Array(16).fill(""); // 16 cells for 4x4
// let gameActive = true;

// const winningCombos = [
//   // rows
//   [0, 1, 2, 3],
//   [4, 5, 6, 7],
//   [8, 9, 10, 11],
//   [12, 13, 14, 15],
//   // cols
//   [0, 4, 8, 12],
//   [1, 5, 9, 13],
//   [2, 6, 10, 14],
//   [3, 7, 11, 15],
//   // diagonals
//   [0, 5, 10, 15],
//   [3, 6, 9, 12],
// ];

// function handleCellClick(e) {
//   const index = e.target.getAttribute('data-index');

//   if (!gameBoard[index] && gameActive) {
//     gameBoard[index] = currentPlayer;
//     e.target.textContent = currentPlayer;

//     const winningCells = checkWinner();
//     if (winningCells) {
//       statusText.textContent = `Player ${currentPlayer} wins!`;
//       statusText.style.color = "white";
//       gameActive = false;

//       // Highlight winning cells
//       winningCells.forEach(i => {
//         const cell = document.querySelector(`[data-index='${i}']`);
//         cell.classList.add("win");
//       });

//     } else if (!gameBoard.includes("")) {
//       statusText.textContent = "It's a draw!";
//       statusText.style.color = "white";
//       gameActive = false;
//     } else {
//       currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//       statusText.textContent = `Current Turn: ${currentPlayer}`;
//       statusText.style.color = "white";
//     }
//   }
// }

// function checkWinner() {
//   for (let combo of winningCombos) {
//     const [a, b, c, d] = combo;
//     if (
//       gameBoard[a] &&
//       gameBoard[a] === gameBoard[b] &&
//       gameBoard[a] === gameBoard[c] &&
//       gameBoard[a] === gameBoard[d]
//     ) {
//       return combo; // return the winning cells
//     }
//   }
//   return null;
// }

// function restartGame() {
//   gameBoard = Array(16).fill("");
//   currentPlayer = 'X';
//   gameActive = true;
//   statusText.textContent = `Current Turn: ${currentPlayer}`;
//   statusText.style.color = "white";
//   renderBoard();
// }

// function renderBoard() {
//   board.innerHTML = "";
//   gameBoard.forEach((cell, index) => {
//     const cellDiv = document.createElement('div');
//     cellDiv.classList.add('cell');
//     cellDiv.setAttribute('data-index', index);
//     cellDiv.textContent = cell;
//     cellDiv.addEventListener('click', handleCellClick);
//     board.appendChild(cellDiv);
//   });
// }

// restartBtn.addEventListener('click', restartGame);

// // Initial render
// renderBoard();

// function handleCellClick(e) {
//   const index = e.target.getAttribute('data-index');

//   if (!gameBoard[index] && gameActive) {
//     gameBoard[index] = currentPlayer;
//     e.target.textContent = currentPlayer;

//     const winningCells = checkWinner();
//     if (winningCells) {
//       statusText.textContent = `Player ${currentPlayer} wins!`;
//       statusText.style.color = "white";
//       gameActive = false;

//       // Draw strike line across winning combo
//       drawWinningLine(winningCells);

//     } else if (!gameBoard.includes("")) {
//       statusText.textContent = "It's a draw!";
//       statusText.style.color = "white";
//       gameActive = false;
//     } else {
//       currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
//       statusText.textContent = `Current Turn: ${currentPlayer}`;
//       statusText.style.color = "white";
//     }
//   }
// }

// function drawWinningLine(combo) {
//   const line = document.createElement("div");
//   line.classList.add("strike-line");

//   const [a, b, c, d] = combo;
//   const firstCell = document.querySelector(`[data-index='${a}']`);
//   const lastCell = document.querySelector(`[data-index='${d}']`);
//   const boardRect = board.getBoundingClientRect();
//   const firstRect = firstCell.getBoundingClientRect();
//   const lastRect = lastCell.getBoundingClientRect();

//   // Calculate line position and angle
//   const x1 = firstRect.left + firstRect.width / 2 - boardRect.left;
//   const y1 = firstRect.top + firstRect.height / 2 - boardRect.top;
//   const x2 = lastRect.left + lastRect.width / 2 - boardRect.left;
//   const y2 = lastRect.top + lastRect.height / 2 - boardRect.top;

//   const length = Math.hypot(x2 - x1, y2 - y1);
//   const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

//   line.style.width = `${length}px`;
//   line.style.transform = `rotate(${angle}deg)`;
//   line.style.left = `${x1}px`;
//   line.style.top = `${y1}px`;

//   board.appendChild(line);
// }

// function restartGame() {
//   gameBoard = Array(16).fill("");
//   currentPlayer = 'X';
//   gameActive = true;
//   statusText.textContent = `Current Turn: ${currentPlayer}`;
//   statusText.style.color = "white";
//   board.querySelectorAll(".strike-line").forEach(line => line.remove()); // remove old line
//   renderBoard();
// }

// const blindBtn = document.getElementById('blindBtn');
// let blindMode = false;

// blindBtn.addEventListener('click', () => {
//   blindMode = !blindMode;
//   board.classList.toggle("blind-mode", blindMode);
// });

const board = document.getElementById('board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let currentPlayer = 'X';
let gameBoard = Array(16).fill(""); // 16 cells for 4x4
let gameActive = true;

const winningCombos = [
  // rows
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15],
  // cols
  [0, 4, 8, 12],
  [1, 5, 9, 13],
  [2, 6, 10, 14],
  [3, 7, 11, 15],
  // diagonals
  [0, 5, 10, 15],
  [3, 6, 9, 12],
];

function handleCellClick(e) {
  const index = e.target.getAttribute('data-index');

  if (!gameBoard[index] && gameActive) {
    gameBoard[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    const winningCells = checkWinner();
    if (winningCells) {
      statusText.textContent = `Player ${currentPlayer} wins!`;
      statusText.style.color = "white";
      gameActive = false;

      // Draw strike line
      drawWinningLine(winningCells);

      // Show popup
      showWinnerPopup(`Player ${currentPlayer} wins!`);

    } else if (!gameBoard.includes("")) {
      statusText.textContent = "It's a draw!";
      statusText.style.color = "white";
      gameActive = false;

      // Show popup for draw
      showWinnerPopup("It's a draw!");
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      statusText.textContent = `Current Turn: ${currentPlayer}`;
      statusText.style.color = "white";
    }
  }
}

function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c, d] = combo;
    if (
      gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c] &&
      gameBoard[a] === gameBoard[d]
    ) {
      return combo; // return the winning cells
    }
  }
  return null;
}

function drawWinningLine(combo) {
  const line = document.createElement("div");
  line.classList.add("strike-line");

  const [a, , , d] = combo;
  const firstCell = document.querySelector(`[data-index='${a}']`);
  const lastCell = document.querySelector(`[data-index='${d}']`);
  const boardRect = board.getBoundingClientRect();
  const firstRect = firstCell.getBoundingClientRect();
  const lastRect = lastCell.getBoundingClientRect();

  // Calculate line position and angle
  const x1 = firstRect.left + firstRect.width / 2 - boardRect.left;
  const y1 = firstRect.top + firstRect.height / 2 - boardRect.top;
  const x2 = lastRect.left + lastRect.width / 2 - boardRect.left;
  const y2 = lastRect.top + lastRect.height / 2 - boardRect.top;

  const length = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

  line.style.width = `${length}px`;
  line.style.transform = `rotate(${angle}deg)`;
  line.style.left = `${x1}px`;
  line.style.top = `${y1}px`;

  board.appendChild(line);
}

function restartGame() {
  gameBoard = Array(16).fill("");
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = `Current Turn: ${currentPlayer}`;
  statusText.style.color = "white";
  board.querySelectorAll(".strike-line").forEach(line => line.remove()); // remove old line
  renderBoard();

  // Hide popup if open
  document.getElementById("winnerPopup").style.display = "none";
}

function renderBoard() {
  board.innerHTML = "";
  gameBoard.forEach((cell, index) => {
    const cellDiv = document.createElement('div');
    cellDiv.classList.add('cell');
    cellDiv.setAttribute('data-index', index);
    cellDiv.textContent = cell;
    cellDiv.addEventListener('click', handleCellClick);
    board.appendChild(cellDiv);
  });
}

// Blind mode toggle
const blindBtn = document.getElementById('blindBtn');
let blindMode = false;

blindBtn.addEventListener('click', () => {
  blindMode = !blindMode;
  board.classList.toggle("blind-mode", blindMode);
});

// Winner popup logic
function showWinnerPopup(message) {
  const popup = document.getElementById("winnerPopup");
  const msg = document.getElementById("winnerMessage");
  msg.textContent = message;
  popup.style.display = "flex";
}

document.getElementById("popupRestartBtn").addEventListener("click", restartGame);

restartBtn.addEventListener('click', restartGame);

// Initial render
renderBoard();
