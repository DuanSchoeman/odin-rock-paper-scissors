let humanScore = 0;
let computerScore = 0;


function getComputerChoice() {
    let num = Math.random();
    if (num>0 && num<=0.33) {
        return "Rock";
    } else if (num > 0.33 && num<=0.66) {
        return "Paper";
    } else if (num > 0.66 && num<=1) {
        return "Scissors";
    } 
}



function playRound(humanChoice) {
    console.clear();
    const computerChoice = getComputerChoice();
    humanChoice = humanChoice.toLowerCase();
    let result = "";
    if (humanChoice == 'rock' && computerChoice == 'Scissors') {
        result = "You win the round";
        humanScore = humanScore + 1;
    } else if (humanChoice == 'rock' && computerChoice == 'Paper') {
        result = "You lose the round";
        computerScore = computerScore + 1;
    } else if (humanChoice == 'rock' && computerChoice == 'Rock') {
        result = "The round is a tie";
    } else if (humanChoice == 'paper' && computerChoice == 'Scissors') {
        result = "You lose the round";
        computerScore = computerScore + 1;
    } else if (humanChoice == 'paper' && computerChoice == 'Paper') {
        result = "The round is a tie";
    } else if (humanChoice == 'paper' && computerChoice == 'Rock') {
        result = "You win the round";
        humanScore = humanScore + 1;
    } else if (humanChoice == 'scissors' && computerChoice == 'Scissors') {
        result = "The round is a tie";
    } else if (humanChoice == 'scissors' && computerChoice == 'Paper') {
        result = "You win the round";
        humanScore = humanScore + 1;
    } else if (humanChoice == 'scissors' && computerChoice == 'Rock') {
        result = "You lose the round";
        computerScore = computerScore + 1;
    }
    
    if ((humanScore + computerScore >= 5)) {
        const results = document.querySelector(".results");
        results.innerHTML = "";  // Clear previous results

        if (humanScore > computerScore) {
            const scoreDisplay = document.createElement("div");
            scoreDisplay.textContent = `Congrats! You have won! Your score: ${humanScore} | Computer Score: ${computerScore}`;
            results.appendChild(scoreDisplay);
        } else if (humanScore < computerScore) {
            const scoreDisplay = document.createElement("div");
            scoreDisplay.textContent = `Oh no! You lost... Your score: ${humanScore} | Computer Score: ${computerScore}`;
            results.appendChild(scoreDisplay);
        }

        humanScore = 0;
        computerScore = 0;

    } else {
        const results = document.querySelector(".results");
        results.innerHTML = "";  // Clear previous results
    
        // Create and add current round result
        const roundResult = document.createElement("div");
        roundResult.textContent = result;
        results.appendChild(roundResult);

        // Create and add scores
        const scoreDisplay = document.createElement("div");
        scoreDisplay.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
        results.appendChild(scoreDisplay);

        results.style.border = "2px solid rgb(24, 216, 100)";
        results.style.borderRadius = "8px";

    }


}





const btnRock = document.querySelector(".btnRock");
btnRock.addEventListener("click", () => playRound("Rock"));

const btnPaper = document.querySelector(".btnPaper");
btnPaper.addEventListener("click", () => playRound("Paper"));

const btnScissors = document.querySelector(".btnScissors");
btnScissors.addEventListener("click", () => playRound("Scissors"));
  


