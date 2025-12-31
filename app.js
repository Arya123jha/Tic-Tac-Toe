let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-button");

let turnO=true; //playerX , playerO
let winnerfound=false
const winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        } 
        box.disabled=true;
        
        checkWinner();
        CheckDraw();
    })
})

const checkWinner= ()=>{
    for(let pattern of winpatterns){
       let pos1val=boxes[pattern[0]].innerText;
       let pos2val=boxes[pattern[1]].innerText;
       let pos3val=boxes[pattern[2]].innerText;
       if(pos1val!="" && pos2val!="" && pos3val!=""){
         if(pos1val===pos2val && pos2val===pos3val){
            let win=document.createElement('div');
            win.className="win";
            win.innerText=`Game Ended \n Congratulations! ${pos1val} is Winner`
            document.body.appendChild(win); 
            boxes.forEach((box)=>{
                box.disabled=true;
            })
            winnerfound=true;
       }
    }
 }      
}

const resetgame = ()=>{
    boxes.forEach((box)=>{
        box.innerHTML="";
        box.disabled=false;
        winnerfound=false;
    })
    document.querySelector(".win")?.remove();
}

resetBtn.addEventListener("click",()=>{
    resetgame();
})

const CheckDraw=()=>{
    let allFilled = Array.from(boxes).every(
        box => box.disabled==true
    );

if (allFilled && winnerfound==false) {
    document.querySelector(".win")?.remove();

    let draw = document.createElement("div");
    draw.className = "win";
    draw.innerText = `Game Ended\nIt's a Draw`;
    document.body.appendChild(draw);
}
}
