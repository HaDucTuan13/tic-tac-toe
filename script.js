const GameBoard = (() => {
    let board = ["","","","","","","","",""];
    const getBoard = () => board;
    const setCell = (index, marker) => {
        if(board[index] === ""){
            board[index] = marker;
            return true;
        }  
        return false;
    };
    const resetBoard = () => {
        board = ["","","","","","","","",""];
    };
    return {getBoard,setCell,resetBoard};
})();

const Player = (name,marker) => {
    return {name, marker};
};

const GameController = (() => {
    let player1= Player("Player 1","X");
    let player2 = Player("Player 2","O");
    let currentPlayer= player1;
    let gameOver = false;
    const setPlayers = (name1, name2) => {
        player1 = Player(name1 || "Player 1","X");
        player2 = Player(name2 || "Player 2","O");
        currentPlayer = player1;
    }
    const switchTurn = ()=>{
        currentPlayer = currentPlayer === player1 ? player2 : player1;// neu khong phi 1 thi chuyen sang 1
    }
    const getCurrentPlayer = () => currentPlayer;
    // return {getCurrentPlayer,switchTurn};
    const checkWinner = () => {
        const b = GameBoard.getBoard();
        const winPatterns = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        for (let pattern of winPatterns){
            const [c,d,f]=pattern;
            if(b[c] && b[c] === b[d] && b[c] === b[f]){// a cai nay la so sanh pattern trong winpaterrn ma co cung ki hieu thi thang 
                gameOver =true;
                return `${currentPlayer.name} thang voi ki hieu ${currentPlayer.marker}`;
            }
        }
        if(!b.includes("")){
            gameOver=true;
            return "Hoa!";
        }
        return null;
    }
    const playRound = (index) => {
        if(gameOver) return "Game da ket thuc!";
        if(GameBoard.setCell(index, currentPlayer.marker)){
            const result = checkWinner();
            if(result) return result;
            switchTurn();
            return `Da danh dau vao o ${index}, gio toi luot ${currentPlayer.name}`;
        }else{
            return "O nay da co ki hieu roi!";
        }
    }
    const resetGame = () => {
        GameBoard.resetBoard();
        currentPlayer= player1;
        gameOver = false;
    }
    return { playRound, resetGame, getCurrentPlayer, setPlayers};
})();

// console.log(GameController.playRound(0)); 
// console.log(GameController.playRound(1)); 
// console.log(GameController.playRound(4)); 
// console.log(GameController.playRound(2)); 
// console.log(GameController.playRound(8)); 
// console.log(GameBoard.getBoard());

const DisplayController = (() => {
    const boardDiv = document.querySelector("#board");
    const resultDiv = document.querySelector("#result");
    const startBtn = document.querySelector("#startBtn");
    const render = () => {
        const board = GameBoard.getBoard();
        boardDiv.innerHTML ="";
        board.forEach((cell,index) => {
            const cellDiv = document.createElement("div");
            cellDiv.classList.add("cell");
            cellDiv.textContent = cell;
            cellDiv.addEventListener("click",() => {
                const result = GameController.playRound(index);
                // console.log(result);
                render();
                if(result) resultDiv.textContent= result;
            })
            boardDiv.appendChild(cellDiv);
        });
    }
    startBtn.addEventListener("click",()=> {
        const name1 = document.querySelector("#player1Name").value;
        const name2 = document.querySelector("#player2Name").value;
        GameController.setPlayers(name1,name2);
        GameController.resetGame();
        resultDiv.textContent="";
        render();
    })
    return {render};
})();

// GameBoard.resetBoard();
// GameBoard.setCell(0, "X");
// GameBoard.setCell(1, "O");
// GameBoard.setCell(4, "X");
// GameBoard.setCell(2, "O");
// GameBoard.setCell(8, "X");
DisplayController.render();
