let PlayerOneChoice = "Rock";
let PlayerTwoChoice = "Paper";

if (PlayerOneChoice === PlayerTwoChoice) {
    console.log("It's a tie!");
}
else if (
    (PlayerOneChoice === "Rock" && PlayerTwoChoice === "Scissors") ||
    (PlayerOneChoice === "Paper" && PlayerTwoChoice === "Rock") ||
    (PlayerOneChoice === "Scissors" && PlayerTwoChoice === "Paper")
) {
    console.log("Player One Wins!");
}
else {
    console.log("Player Two Wins!");
}