console.log("Hello World");

let getComputerChoice = function() {
    let randomNum = Math.floor(Math.random() * 10);

    if (randomNum == 0 || randomNum == 1 || randomNum == 2) {
        return "rock";
    }
    else if (randomNum == 3 || randomNum == 4 || randomNum == 5) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

// let getHumanChoice = function() {
//     let choice = prompt("Choose 'Rock', 'Paper' or 'Scissors':");
//     choice = choice.toLowerCase();
//     if (choice == "rock") {
//         return choice;
//     }
//     else if (choice == "paper") {
//         return choice;
//     }
//     else if (choice == "scissors") {
//         return choice;
//     }
//     else {
//         alert("Only enter rock, paper or scissors");
//     }
// }

const resultsContainer = document.querySelector("#resultsContainer");
const content = document.createElement("div");
const result = document.createElement("p");
const runningScore1 = document.createElement("p");
const runningScore2 = document.createElement("p");
const winner = document.createElement("p");
content.appendChild(winner);
content.appendChild(result);
content.appendChild(runningScore1);
content.appendChild(runningScore2);
resultsContainer.appendChild(content);

let humanScore = 0;
let computerScore = 0;
let playRound = function(human_choice, computer_choice) {
    let resultText = "";
    if(computer_choice == "rock" && human_choice == "paper") {
        humanScore++;
        resultText = "You win!Paper beats Rock";
    }
    else if(computer_choice == "rock" && human_choice == "scissors") {
        computerScore++;
        resultText = "You lose!Rock beats Scissors";
    }
    else if(computer_choice == "paper" && human_choice == "rock") {
        computerScore++;
        resultText = "You lose!Paper beats Rock";
    }
    else if(computer_choice == "paper" && human_choice == "scissors") {
        humanScore++;
        resultText = "You win!Scissors beat paper";
    }
    else if(computer_choice == "scissors" && human_choice == "paper") {
        computerScore++;
        resultText = "You lose!Scissors beat paper";
    }
    else if(computer_choice == "scissors" && human_choice == "rock") {
        humanScore++;
        resultText = "You win!Rock beats Scissors";
    }
    else {
        resultText = `No one wins!${human_choice} cannot beats ${computer_choice}`;
    }

    content.classList.add("content");

    result.textContent = resultText;
    runningScore1.textContent = "HumanScore: " + humanScore;
    runningScore2.textContent = "ComputerScore: " + computerScore;

    content.appendChild(result);
    content.appendChild(runningScore1);
    content.appendChild(runningScore2);
    
    if (humanScore === 5 || computerScore === 5) {
        if (humanScore ===5) {
            winner.textContent = "Congratulation!! You Won!!"
        } else {
            winner.textContent = "Computer Won!!";
        }
        const buttons = document.querySelectorAll("button");
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].disabled = true;
        }
        const playAgain = document.createElement("button");
        playAgain.textContent = "Play Again";
        playAgain.addEventListener("click", () => {
            for (let i = 0; i < buttons.length; i++) {
                buttons[i].disabled = false;
            }
            humanScore = 0;
            computerScore = 0;
            winner.textContent = "";
            content.removeChild(playAgain);
            resultsContainer.removeChild(content);
        })
        content.appendChild(winner);
        content.appendChild(playAgain);
    }
    
    resultsContainer.appendChild(content);
}

// const buttons = document.querySelectorAll("button");
// for (let i = 0; i < buttons.length; i++) {
//     let humanChoice;
//     switch(i) {
//         case 0: humanChoice = "rock";break;
//         case 1: humanChoice = "paper";break;
//         case 2: humanChoice = "scissors";break;
//     }
//     buttons[i].addEventListener("click", () => {
//         playRound(humanChoice, getComputerChoice());
//     })
// }

const home = document.querySelector("#home");
home.addEventListener("click", (e) => {
    switch(e.target.id) {
        case "rock": humanChoice = "rock"; break;
        case "paper": humanChoice = "paper"; break;
        case "scissors": humanChoice = "scissors"; break;
    }
    playRound(humanChoice, getComputerChoice());
});