//Initialization
let playerSelectionButtons=document.querySelector("#playerSelectionButtons");
playerSelectionButtons.addEventListener("click", playerSelected);
let computerSelectionSpan=document.querySelector("#computerSelectionSpan");
let playerPointsSpan = document.querySelector("#playerPointsSpan");
let computerPointsSpan = document.querySelector("#computerPointsSpan");
let gameResultsP=document.querySelector("#gameResultsP");
let gameOverDiv = document.querySelector("#gameOverDiv");
gameOverDiv.hidden = true;
let gameOverP=document.querySelector("#gameOverP");
let newGameButton=document.querySelector("#newGameButton");
newGameButton.addEventListener("click",newGame);

let playerScore = 0;
let computerScore = 0;

updateScores(playerScore,computerScore);


function playerSelected(e) {
   let playerChoice = e.target.innerText;
   console.log(`player choice is ${playerChoice}`);
   playRound(playerChoice);    
}

function playRound(playerChoice) {
   let computerChoice=getComputerChoice();
   console.log(`computerChoice is ${computerChoice}`);    
   let res = "";

    if (computerChoice===playerChoice) {
        res="Tie";
    } else if (
                (computerChoice==="Rock" && playerChoice==="Scissors")
                ||
                (computerChoice==="Paper" && playerChoice==="Rock")
                ||
                (computerChoice==="Scissors" && playerChoice==="Paper")
            ) {
                res="ComputerWins";
                ++computerScore;
            } else {
                res="PlayerWins";
                ++playerScore;
            };
    
    updateScores(playerScore,computerScore);
    updateTexts(playerChoice,computerChoice,res);
    
    if (playerScore===5 || computerScore===5) gameOver();
} 

function updateScores(playerScore,computerScore) {    
    playerPointsSpan.innerText=playerScore;
    computerPointsSpan.innerText=computerScore;
}

function updateTexts(playerChoice,computerChoice,gameResults) {
    
    computerSelectionSpan.innerText=computerChoice;

    let resultText=""
    switch (gameResults) {
        case "Tie":
            resultText="It's a tie! No one gets a point"
            break;
        case "ComputerWins":
            resultText=`You lost! ${computerChoice} beats ${playerChoice}`
            break;
        case "PlayerWins":
            resultText=`Great! your ${playerChoice} beat the computer's ${computerChoice}`
            break;
        case "NewGame":
            resultText="";
            break;
        default:
            resultText=`Unknown results`;    
    };
    gameResultsP.innerText=resultText;
}

function getComputerChoice () {
    let randomNumber=Math.random();
    if (randomNumber<0.33) {
        return "Rock";
    } else 
        if (randomNumber>0.66) {
            return "Paper";
        } else
        {
            return "Scissors";
        }
}


function gameOver() {
    let winner = (playerScore>computerScore) ? "Player" : "Computer";
    gameOverP.innerText=`Game is over, ${winner} won!`;

    disableButtons(true);
    gameOverDiv.hidden=false;

}

function newGame() {
    gameOverDiv.hidden=true;
    playerScore = 0;
    computerScore = 0;
    updateScores(playerScore,computerScore);
    updateTexts("","","NewGame");
    disableButtons(false);
}

function disableButtons(bool) {
    let buttons=playerSelectionButtons.querySelectorAll("button");
    buttons.forEach(button => {
        (bool===true) ? (button.disabled=true) : (button.disabled=false);
    });
}

