let Rock = 0
let Paper = 1
let Scissors = 2

let Player = Math.floor(Math.random() * 3);
let Computer = Math.floor(Math.random() * 3);

if (Player === 0) {
  console.log ("Player picked:" + "   Rock")
} else if (Player === 1) {
  console.log ("Player picked:" + "   Paper")
} else {
  console.log ("Player picked:" + "   Scissors")
}

if (Computer === 0) {
  console.log ("Computer picked:" + " Rock")
} else if (Computer === 1) {
  console.log ("Computer picked:" + " Paper")
} else {
  console.log ("Computer picked:" + " Scissors")
}

let PlayerWins 
= (Player === 0 && Computer === 2) || (Player === 2 && Computer === 1) || (Player === 1 && Computer === 0);

if (Player === Computer) {
  console.log ("It is a tie!")
} else if (PlayerWins) {
  console.log ("The Player Won!")
} else {
  console.log ("The Computer Won!")
}
