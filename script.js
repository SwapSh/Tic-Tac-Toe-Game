const cells = document.querySelectorAll('.cell');
const restartButton = document.querySelector('.restart-button');
const statusDisplay = document.querySelector('.status');
const winLine = document.querySelector('.win-line');
let currentPlayer = 'X';
let gameActive = true;
let gameState = ['', '', '', '', '', '', '', '', ''];

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameState[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    checkResult();
}

function showWinLine(winningCells) {
    const startCell = cells[winningCells[0]];
    const endCell = cells[winningCells[2]];
    const board = document.querySelector('.board');
    const boardRect = board.getBoundingClientRect();
    const startRect = startCell.getBoundingClientRect();
    const endRect = endCell.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2 - boardRect.left;
    const startY = startRect.top + startRect.height / 2 - boardRect.top;
    const endX = endRect.left + endRect.width / 2 - boardRect.left;
    const endY = endRect.top + endRect.height / 2 - boardRect.top;

    const length = Math.sqrt((endX - startX) ** 2 + (endY - startY) ** 2);
    const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

    winLine.style.width = length + 'px';
    winLine.style.transform = `translate(${startX}px, ${startY}px) rotate(${angle}deg)`;
    winLine.style.opacity = '1';
}

function checkResult() {
    let roundWon = false;
    let winningCells = [];
    let winType = '';
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            winningCells = winCondition;
            winType = i < 3 ? 'row' : i < 6 ? 'col' : 'diag';
            break;
        }
    }

    if (roundWon) {
        winningCells.forEach(index => {
            cells[index].classList.add('winning');
        });
        showWinLine(winningCells);
        statusDisplay.innerHTML = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    let roundDraw = !gameState.includes('');
    if (roundDraw) {
        statusDisplay.innerHTML = 'Draw!';
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;
}

function restartGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.classList.remove('x', 'o', 'winning');
    });
    winLine.style.opacity = '0';
    winLine.style.width = '0';
    winLine.style.transform = 'none';
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartButton.addEventListener('click', restartGame);
statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;