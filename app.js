let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let buttonCount = 0

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const resetGame = () => {
    turnO = true;
    buttonCount = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const newGame = () => {
    resetGame();
    msg.innerText = "New Game Started";
}

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    };
};

const drawMatch = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
    
    if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
        if(pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val);
        } else if(buttonCount == 9) {
                msg.innerText = "It's a Draw!";
                msgContainer.classList.remove("hide");
            }
        }
    } 
    }

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO) {
            box.innerText = "O";
            turnO = false;
            box.style.color = "green"
        } else {
            box.innerText = "X";
            turnO = true;
            box.style.color = "#b0413e"
        }
        box.disabled = true;
        buttonCount++;
        checkWinner();
    });
});

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", newGame);
