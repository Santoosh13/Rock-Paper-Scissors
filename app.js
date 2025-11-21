let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const uscore = document.querySelector("#user-score");
const cscore = document.querySelector("#computer-score");

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userchoiceid = choice.getAttribute("id");
        playgame(userchoiceid);
    })
});

const drawgame = (userchoiceid,comchoice) =>{
    console.log("The game is draw");
    msg.innerText = `The game is a draw ${userchoiceid} and ${comchoice} are same`;
    msg.style.backgroundColor = "black";
}

const showwinner = (userwin,userchoiceid,comchoice) => {
    if(userwin){
        userscore++;
        uscore.innerText = userscore;
        msg.innerText = `You win! ${userchoiceid} beats ${comchoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        computerscore++;
        cscore.innerText = computerscore;
        msg.innerText = `You lost! ${comchoice} beats ${userchoiceid}`;
        msg.style.backgroundColor = "red";
    }
}
const playgame = (userchoiceid) => {
    console.log("User choice is: ",userchoiceid);
    const comchoice = computerchoice();
    console.log("Computer choice is: ",comchoice);

    if(userchoiceid === comchoice){
        drawgame(userchoiceid,comchoice);
    }
    else{
        let userwin = true;
        if(userchoiceid === "rock"){
            userwin = comchoice === "paper" ? false:true;
        }
        else if(userchoiceid === "paper"){
            userwin = comchoice === "scissors" ? false:true;
        }
        else{
            userwin = comchoice === "rock" ?false:true;
        }
        showwinner(userwin,userchoiceid,comchoice);
    }
}

const computerchoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx]; 
}

//https://github.com/Santoosh13/Rock-Paper-Scissors