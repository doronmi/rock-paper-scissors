
// Console-based game

// Initialization 
let humanScore = 0;
let computerScore = 0;
// Play the game
playGame();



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
    let resp = "invalid input";
    while (resp === "invalid input") {          //make usre we get one of the 3 valid responses
        let resp = prompt("What is your choice?");
        if (resp === null) {resp="invalid input"};        
        resp = resp.toLowerCase();              //eliminate case issues
        if (resp==="rock" || resp==="paper" || resp==="scissors") {
            return resp;
        } else {
            console.log(`"${resp}" is an invalid input. Please select between 'Rock', 'Paper' or 'Scissors' (case insensitive).`);
            //return "Invalid input";
        };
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

function playGame () {
    for(let i=1; i<=5; i++) {
        console.log(`\nStarting round ${i}`);
        let humanChoice=getHumanChoice();
        console.log("Human chose: "+humanChoice);
        let computerChoice=getComputerChoice();
        console.log("Computer chose: "+computerChoice);
        playRound(computerChoice,humanChoice);
        console.log("Computer Score: "+computerScore);
        console.log("Human Score: "+humanScore);
    };
    console.log("\nGame Over!");
    if (computerScore===humanScore) {
        console.log(`It's a tie of ${humanScore} points each`);
    } else {
        (computerScore>humanScore) ? 
        (
            console.log(`Computer won with ${computerScore} points over your ${humanScore} points`)
         ) :
        (
            console.log(`Congrats! you won with ${humanScore} points the computer's ${computerScore} points`)
        );
         
    };
    return; 
}

