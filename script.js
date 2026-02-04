// i need to make a gameboard object, pplayer object, game flow object 

const Gameboard = (() => {
  // Private variable - array of 9 elements
  let board = ["", "", "", "", "", "", "", "", ""];
  // Using empty strings makes it easy to check if a spot is taken
  
  // Public methods
  const getBoard = () => {
    return [...board];  // Actually returns a copy
  };
  
  const placeMark = (index, marker) => {
    // Things to consider:
    // 1. Is the index valid? (0-8)
    // 2. Is that spot already taken?
    // 3. Should this method return true/false for success/failure?
    // 4. Or should it just place the mark and let game controller validate?
    if (index <= 8 && index >= 0 ) {
      if (board[index] === ""){
        board[index] = marker
        return true

      } else{
        console.log("spot already taken")
        return false
      }
      
    } else {
      console.log("invalid index")
      return false
    }
  
  };
  
  const resetBoard = () => {
    // How do you clear the board back to initial state?
    board.fill("")
  };
  
  // Return public methods
  return {
    getBoard,
    placeMark,
    resetBoard
  };
})();




// Factory function to create player objects
const createPlayer = (name, marker) => {
  // Each player needs:
  // - name property
  // - marker property (X or O)
  
  // Consider: Do players need methods? 
  // - getName()?
  // - getMarker()?
  // Or just return an object with properties?
  
  return {
    name, marker
  };
};


const GameController = (() => {
  // Private variables:
  // - player1 and player2 (created using your factory)
  // - currentPlayer (tracks whose turn it is)
  // - gameOver flag?

  let player1 = createPlayer("Player1", "X")
  let player2 = createPlayer("Player2", "O")
  let gameover = false
  let currentPlayer = player1
  
  // Private methods:
  // - switchPlayer() - alternates turns
  // - checkWinner() - checks for winning conditions
  // - checkTie() - checks if board is full with no winner
  const switchPlayer = () =>{
    if (currentPlayer === player1) {
      currentPlayer = player2
    } else {
      currentPlayer = player1

    }
  }


  const checkWinner = (board) => {
    for (let i = 0; i < winningCombinations.length; i++) {
      let combo = winningCombinations[i];
      const one = board[combo[0]];
      const two = board[combo[1]];
      const three = board[combo[2]];
      
      if (one !== "" && one === two && two === three) {
        return currentPlayer;  // Someone won!
      }
    }
    return false;  // No winner found after checking all combos
  }


  const checkTie = (board) => {
    return (!checkWinner(board) && board.every(str => str !== ''))
     //check if anybodys won and if the board is filled 
  }


  // Public methods:
  // - playRound(index) - handles one turn
  // - getCurrentPlayer()
  // - getGameStatus() or isGameOver()
  // - resetGame() 
   
  const playRound = (index) => {
    // Check if game is still active
    if (gameover) {
      console.log("Game is over! Please reset the game.");
      return;
    }

    console.log(`It's ${currentPlayer.name}'s turn`);

    // Try to place the mark using the index parameter
    if (Gameboard.placeMark(index, currentPlayer.marker)) {
      let gameboard = Gameboard.getBoard();
      console.log(Gameboard.getBoard());

      // Check for winner
      let winner = checkWinner(gameboard);
      if (winner) {
        console.log(`${winner.name} wins!`);
        gameover = true;
        return;
      }

      // Check for tie
      if (checkTie(gameboard)) {
        console.log("It's a tie!");
        gameover = true;
        return;
      }

      // Switch to next player
      switchPlayer();
      console.log(`Next turn: ${currentPlayer.name}`);
    }
  }

  const getCurrentPlayer = () => {
    return currentPlayer
  }

  const getGameStatus = () => {
    return gameover
  }

  const resetGame = () => {
    Gameboard.resetBoard();
    currentPlayer = player1;
    gameover = false;
    console.log("Game has been reset. Player1's turn!");
  }

  
  // Winning combinations to check:
  const winningCombinations = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal
    [2, 4, 6]  // anti-diagonal
  ];

  return {
    playRound,
    getCurrentPlayer,
    getGameStatus,
    resetGame
  }
})();

const GameController = () => {
  //this handles dom manipulation 
}