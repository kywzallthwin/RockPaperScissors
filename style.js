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
// console.log(getComputerChoice());    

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
// console.log(getHumanChoice());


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
    const resultsContainer = document.querySelector("#resultsContainer");
    const content = document.createElement("div");
    content.classList.add("content");

    const result = document.createElement("p");
    result.textContent = resultText;
    const runningScore1 = document.createElement("p");
    runningScore1.textContent = "HumanScore: " + humanScore;
    const runningScore2 = document.createElement("p");
    runningScore2.textContent = "ComputerScore: " + computerScore;

    // content.textContent = resultText;
    content.appendChild(result);
    content.appendChild(runningScore1);
    content.appendChild(runningScore2);
    
    const winner = document.createElement("p");
    if (humanScore === 5) {
        winner.textContent = "Congratulation!! You Won!!"
    } else if (computerScore === 5) {
        winner.textContent = "Computer Won!!";
    }
    content.appendChild(winner);
    
    resultsContainer.appendChild(content);
}

// let playGame = function() {
//     for(let i = 0; i < 5; i++) {
//         let computerChoice = getComputerChoice();
//         let humanChoice = getHumanChoice();
//         playRound(humanChoice, computerChoice);
//     }
// }
// playGame();


const buttons = document.querySelectorAll("button");
for (let i = 0; i < buttons.length; i++) {
    let humanChoice;
    switch(i) {
        case 0: humanChoice = "rock";break;
        case 1: humanChoice = "paper";break;
        case 2: humanChoice = "scissors";break;
    }
    buttons[i].addEventListener("click", () => {
        playRound(humanChoice, getComputerChoice());
    })
}