// Test file for Tic Tac Toe Console Game
// Run this after loading script.js to test your game

console.log("=== Testing Tic Tac Toe Console Game ===");
console.log("Board positions:");
console.log(" 0 | 1 | 2 ");
console.log("-----------");
console.log(" 3 | 4 | 5 ");
console.log("-----------");
console.log(" 6 | 7 | 8 ");
console.log("");

// Test game 1: X wins with top row
console.log("Test 1: X wins with top row");
GameController.playRound(0); // X
GameController.playRound(3); // O
GameController.playRound(1); // X
GameController.playRound(4); // O
GameController.playRound(2); // X wins

console.log("\n--- Resetting Game ---");
GameController.resetGame();

// Test game 2: O wins with diagonal
console.log("\nTest 2: O wins with diagonal");
GameController.playRound(1); // X
GameController.playRound(0); // O
GameController.playRound(3); // X
GameController.playRound(4); // O
GameController.playRound(5); // X
GameController.playRound(8); // O wins

console.log("\n--- Resetting Game ---");
GameController.resetGame();

// Test game 3: Tie game
console.log("\nTest 3: Tie game");
GameController.playRound(0); // X
GameController.playRound(1); // O
GameController.playRound(2); // X
GameController.playRound(4); // O
GameController.playRound(3); // X
GameController.playRound(5); // O
GameController.playRound(7); // X
GameController.playRound(6); // O
GameController.playRound(8); // X - Tie!