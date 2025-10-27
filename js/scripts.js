
let humanScore = 0;
let computerScore = 0;

let humanChoice=getHumanChoice();
console.log("Human chose: "+humanChoice);
let computerChoice=getComputerChoice();
console.log("Computer chose: "+computerChoice);


playRound(computerChoice,humanChoice);
console.log("Computer Score: "+computerScore);
console.log("Human Score: "+humanScore);


function getComputerChoice () {
    let randomNumber=Math.random();
    //console.log("randomNumber="+randomNumber);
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

function getHumanChoice () {
    let resp = prompt("What is your choice?");
    if (resp === null) {resp="no answer provided"};
    //console.log(resp+" of type "+  (typeof resp));
    resp = resp.toLowerCase(); //eliminate case issues
    //console.log(resp);
    if (resp==="rock" || resp==="paper" || resp==="scissors") {
    //    console.log("returning "+resp);
        return resp;
    } else {
        console.log(`"${resp}" is an invalid input. Please select between 'Rock', 'Paper' or 'Scissors' (case insensitive).`);
        return "Invalid input";
    };
}

function playRound(computerChoice, humanChoice) {
    computerChoice = computerChoice.toLowerCase();
    humanChoice = humanChoice.toLowerCase();

    if (computerChoice===humanChoice) {
        console.log("It's a tie! No one gets a point");
    } else if (
                (computerChoice==="rock" && humanChoice==="scissors")
                ||
                (computerChoice==="paper" && humanChoice==="rock")
                ||
                (computerChoice==="scissors" && humanChoice==="paper")
            ) {
                console.log(`You lost! ${computerChoice} beats ${humanChoice}`);
                ++computerScore;
            } else {
                console.log(`Great! your ${humanChoice} beat the computer's ${computerChoice}`);
                ++humanScore;
            }
} 
