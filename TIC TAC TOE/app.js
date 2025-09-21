let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newGame=document.querySelector("#new-game");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO = true;
let count=0;
const winPatterns=  [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];
const resetGame=()=>{
  let turnO = true;
  enable();
  msgcontainer.classList.add("hide");
}
boxes.forEach((box) => {
  box.addEventListener("click",()=>{
    if(turnO){
      box.innerText="O";
      turnO=false;
    }
    else{
      box.innerText="X";
      box.style.color="green";
      turnO=true;
    }
    box.disabled=true;
    count++;
    let iswinner=checkWinner();
    if(count===9 && !iswinner){
      drawGame();
    }
});
});
const disable=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
}
const enable=()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
}
const drawGame=()=>{
  msg.innerText="The game is draw.";
  msgcontainer.classList.remove("hidden");
  disable();
}
const showWinner = (winner)=>{
  msg.innerText=`Congratulations, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disable();
}
const checkWinner = () =>{
  for(let pattern of winPatterns){
    let pos1=boxes[pattern[0]].innerText;
    let pos2=boxes[pattern[1]].innerText;
    let pos3=boxes[pattern[2]].innerText;
    if(pos1!="" && pos2!="" && pos3!=""){
      if(pos1===pos2 && pos2===pos3){
        console.log("Winner",pos1);
        showWinner(pos1);
      }
    }
  }
};

newGame.addEventListener("click", resetGame);
reset.addEventListener("click",resetGame);