Rock-Paper-Scissors Game
A simple command-line Rock-Paper-Scissors game written in JavaScript. The computer picks randomly, and so does the player (for now — no user input yet). The program prints both picks and announces the winner.

How It Works
1. Set up the choices. Three numbers represent the three choices:
    Rock = 0
    Paper = 1
    Scissors = 2

2. Random picks
   Both the Player and the Computer get a random number between 0 and 2:

Javascript
let Player = Math.floor(Math.random() * 3);
let Computer = Math.floor(Math.random() * 3);

3. Show what each side picked
   The code checks the number and prints the matching word (Rock, Paper, or Scissors) for both the Player and the Computer.
4. Decide the winner
   A variable called PlayerWins checks all three ways the Player can beat the Computer:
    Rock beats Scissors
    Scissors beats Paper
    Paper beats Rock

Javascript
let PlayerWins =
  (Player === 0 && Computer === 2) ||
  (Player === 2 && Computer === 1) ||
  (Player === 1 && Computer === 0);

5. Print the result
   If Player and Computer picked the same thing → it's a tie.
   If PlayerWins is true → the Player won.
   Otherwise → the Computer won.

How to Run It
1. Make sure Node.js is installed. Check with:

   node -v

2. Open a terminal in the project folder.
3. Run the file:

   node Rock-Paper-Scissors.js

4. The result prints right in the terminal. Run it again to see a new random matchup.

Example Output

Player picked:   Rock
Computer picked: Scissors
The Player Won!

Possible Next Steps
1. Let the Player type in their choice instead of picking randomly.
2. Keep score across multiple rounds.
3. Add a "best of 3" or "best of 5" mode.
