
const Player = (name, marker) => {
    return { name, marker };
};


const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const placeMarker = (index, marker) => {
      
        if (board[index] === "") {
            board[index] = marker;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return { getBoard, placeMarker, resetBoard };
})();


const GameController = (() => {
    let players = [];
    let activePlayerIndex = 0;
    let isGameOver = false;

    const startGame = (p1Name, p2Name) => {
        players = [
            Player(p1Name, "X"),
            Player(p2Name, "O")
        ];
        activePlayerIndex = 0;
        isGameOver = false;
        Gameboard.resetBoard();
        DisplayController.updateMessage(`> ${getActivePlayer().name}'S TURN [${getActivePlayer().marker}]`);
        DisplayController.renderBoard();
    };

    const getActivePlayer = () => players[activePlayerIndex];

    const switchTurn = () => {
        activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
    };

    const playRound = (index) => {
      
        if (isGameOver) return;

   
        if (Gameboard.placeMarker(index, getActivePlayer().marker)) {
            
            if (checkWin()) {
                isGameOver = true;
                DisplayController.updateMessage(`> SYSTEM ALERT: ${getActivePlayer().name} WINS!`);
            } else if (checkDraw()) {
                isGameOver = true;
                DisplayController.updateMessage(`> SYSTEM ALERT: IT'S A DRAW!`);
            } else {
                switchTurn();
                DisplayController.updateMessage(`> ${getActivePlayer().name}'S TURN [${getActivePlayer().marker}]`);
            }
            
          
            DisplayController.renderBoard();
        }
    };

    const checkWin = () => {
        const b = Gameboard.getBoard();
      
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8], 
            [0, 4, 8], [2, 4, 6]             
        ];

        return winConditions.some(combo => {
            return b[combo[0]] !== "" && 
                   b[combo[0]] === b[combo[1]] && 
                   b[combo[1]] === b[combo[2]];
        });
    };

    const checkDraw = () => {
       
        return !Gameboard.getBoard().includes("");
    };

    return { startGame, playRound };
})();


const DisplayController = (() => {
   
    const boardElement = document.getElementById('board');
    const messageElement = document.getElementById('message');
    const setupSection = document.getElementById('setup');
    const gameSection = document.getElementById('game');
    
    const p1Input = document.getElementById('p1-name');
    const p2Input = document.getElementById('p2-name');
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');

    
    startBtn.addEventListener('click', () => {
        const p1Name = p1Input.value.trim() || "PLAYER 1";
        const p2Name = p2Input.value.trim() || "PLAYER 2";
        
        setupSection.style.display = 'none';
        gameSection.style.display = 'flex';
        
        GameController.startGame(p1Name, p2Name);
    });

    restartBtn.addEventListener('click', () => {
        const p1Name = p1Input.value.trim() || "PLAYER 1";
        const p2Name = p2Input.value.trim() || "PLAYER 2";
        GameController.startGame(p1Name, p2Name);
    });

    const updateMessage = (text) => {
        messageElement.textContent = text;
    };

    const renderBoard = () => {
        
        boardElement.innerHTML = "";
        const currentBoard = Gameboard.getBoard();

        
        currentBoard.forEach((mark, index) => {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.textContent = mark;
            
            if (mark !== "") {
                cell.classList.add('taken');
            }

            cell.addEventListener('click', () => {
                GameController.playRound(index);
            });

            boardElement.appendChild(cell);
        });
    };

    return { renderBoard, updateMessage };
})();