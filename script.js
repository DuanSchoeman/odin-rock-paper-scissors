let humanScore = 0;
let computerScore = 0;

function playGame() {
    let roundResult = "";
    for (let i=1;i<=5;i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        roundResult = playRound(humanSelection, computerSelection);
        console.log(roundResult)
    }

    console.log("Final Scores")
    console.log("Human Score: " + humanScore)
    console.log("Computer Score: " + computerScore)
    
    if (humanScore>computerScore) {
        console.log("You win!!!")
    } else if (computerScore>humanScore) {
        console.log("You lose!!!")
    } else {
        console.log("It's a tie!!!")
    }

}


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

function getHumanChoice() {
    return prompt("Rock, paper, Scissors! Please enter your choice:")
}




function playRound(humanChoice, computerChoice) {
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
    return result;
}


playGame();


