/*-------------------- Factory Function ----------------------*/
function createPlayer(name, marker) {
    return {
        name,
        marker,
    }
}

/*-------------------- Module GameBoard State ----------------------*/

const GameBoard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;

    function setMarker(marker, position) {
        if (board[position] == "") {
            board[position] = marker;
            return true;
        }
        return false;
    }

    function reset() {
        board = ["", "", "", "", "", "", "", "", ""];
    }
    return { getBoard, setMarker, reset };
})();


/*-------------------- Module Control: turn, result, gameFlow ----------------------*/

const playController = (() => {
    let player = [
        createPlayer("player1", "X"),
        createPlayer("player2", "O"),
    ];

    let turn = player[0];
    let gameOver = true;





    const setPlayerName = (playername1, playername2) => {
        player[0].name = playername1;
        player[1].name = playername2;
    }

    const changeTurn = () => {
        if (turn == player[0]) {
            turn = player[1];
        } else {
            turn = player[0];
        }
    }

    const getCurrentPlayer = () => turn;

    const checkWinner = () => {
        const winningCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        const currentBoard = GameBoard.getBoard();

        return winningCombos.some((combo) =>
            combo.every((position) => currentBoard[position] === turn.marker)
        );
    };

    const checkTie = () => {
        return GameBoard.getBoard().every((cell) => cell !== "");


    };

    const playRound = (position) => {
        let playerMove = GameBoard.setMarker(turn.marker, position);
        if (gameOver) {
            return "restart";
        }

        if (!playerMove) {
            return "This position has already been played";
        }

        if (checkWinner()) {
            gameOver = true;
            return `${turn.name} wins!`;
        }

        if (checkTie()) {
            gameOver = true;
            return `It's a tie!`;
        }

        changeTurn()
        return `${turn.name}'s turn (${turn.marker})`;
    }

    const restart = () => {
        GameBoard.reset();
        turn = player[0];
        gameOver = false;
    }


    return { setPlayerName, playRound, getCurrentPlayer, restart };



})();

/*-------------------- Module DOM DISPLAY ----------------------*/

const displayController = (() => {

    const cells = document.querySelectorAll(".cell");
    const startBtn = document.getElementById("startGame");
    const restartBtn = document.getElementById("restart");
    const player1 = document.getElementById("playername1");
    const player2 = document.getElementById("playername2");
    const textRendered = document.getElementById("gameMessage");

    let gameOver = false;

    startBtn.addEventListener("click", () => {
        gameOver = true;
        const name1 = player1.value.trim() || "Player 1";
        const name2 = player2.value.trim() || "Player 2";


        playController.setPlayerName(name1, name2);


        playController.restart()
        render();

    });

    restartBtn.addEventListener("click", () => {

        playController.restart()
        textRendered.textContent = ""
        render();

    });
    const render = () => {
        cells.forEach((cell, position) => {
            cell.textContent = GameBoard.getBoard()[position];
        });
    };



    cells.forEach(cell => {
        cell.addEventListener("click", () => {
            const position = Number(cell.id);
            const message = playController.playRound(position - 1);
            textRendered.textContent = message;
            render();
        });
    });

    return { render };

})();