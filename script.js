const container=document.querySelector(".container");
for(let i=0;i<=80;i++){
    const box=document.createElement("div");
    box.classList.add("box");
    box.setAttribute("contenteditable","true");
    box.setAttribute("tabindex","0");
    box.dataset.index=i;
    container.appendChild(box);
}

function setbox(){
    const puzzle = [
  5,3,0, 0,7,0, 0,0,0,
  6,0,0, 1,9,5, 0,0,0,
  0,9,8, 0,0,0, 0,6,0,

  8,0,0, 0,6,0, 0,0,3,
  4,0,0, 8,0,3, 0,0,1,
  7,0,0, 0,2,0, 0,0,6,

  0,6,0, 0,0,0, 2,8,0,
  0,0,0, 4,1,9, 0,0,5,
  0,0,0, 0,8,0, 0,7,9
];
    let boxes=document.querySelectorAll(".box");
    boxes.forEach((box,i)=>{
    if(puzzle[i]!==0){
        box.textContent=puzzle[i];
        box.contentEditable="false";
        box.classList.add("fixed");
    }
});
}
setbox();
//fn to check win
function checkwin(){
    let boxes=document.querySelectorAll(".box");
  const board=Array.from(boxes).map(box =>
    Number(box.textContent) || 0
  );
  if( checkRows(board) && checkColumns(board) && checkBoxes(board)){
    alert("SUDOKU SOLVED CORRECTLY!")
  }
  else{
    alert("SUDOKU INCORRECT!")
  }
}
function isValidGroup(values){
     const set =new Set();

     for(let v of values){
        if(v<1 || v>9 || set.has(v)){
            return false;
        }
        set.add(v);
     }
     return set.size === 9;
}
function checkRows(board){
   for(let r=0;r<9;r++){
      const row=[];
        for(let c=0;c<9;c++){

            row.push(board[r*9 +c]);
        }
        if(!isValidGroup(row))
            return false;
   }
   return true;
}
function checkColumns(board){
    for (let c=0; c <9; c++){
        const col=[];
        for (let r=0; r < 9; r++){
            col.push(board[r*9 +c]);
        }
        if(!isValidGroup(col))return false;
    }
    return true;
}
//3x3 checker fn
function checkBoxes(board){
for (let br= 0; br <3 ;br++){
    for (let bc=0; bc < 3; bc++){
        const box=[];
        for(let r=0;r<3;r++){
            for(let c=0 ;c <3;c++){
                const index=(br*3+r)*9 + (bc * 3 +c);
                box.push(board[index]);
            }
        }
        if(!isValidGroup(box))return false;
    }
}
return true;
}
checkwin();
//Game logic
//Select all boxes
let boxes=document.querySelectorAll(".box");
//Input validation
boxes.forEach(box =>{
    //Runs whenever user types
    box.addEventListener("input",()=>{
        //Remove non-numbers
        box.textContent=box.textContent.replace(/[^1-9]/g, "");
        // Allow only one digit
        if(box.textContent.length >1){
            box.textContent=box.textContent[0];
        }
    });
    //Prevent invalid keys before typing
    box.addEventListener("keydown",(e)=>{
        const allowedKeys = [
            "Backspace",
            "Delete",
            "ArrowLeft",
            "ArrowRight",
            "Tab"
        ];
        if(allowedKeys.includes(e.key))return ;

        if(!/^[1-9]$/.test(e.key)){
            e.preventDefault();
        }
    });
});

//Key movement
let cells=document.querySelectorAll(".box");
cells.forEach(box=>{
    box.addEventListener("keydown",(e)=>{
        const index=Number(box.dataset.index);
        let targetIndex=null;
        switch(e.key){
            case "ArrowRight":
              targetIndex=index+1;
               break;
            case "ArrowLeft":
                targetIndex=index-1;
                break;
            case "ArrowDown":
                targetIndex=index+9;
                break;
            case "ArrowUp":
                targetIndex=index-9;
                break;
            default:
                return;//not an arrow key
        }
        //Prevent caret movement
        e.preventDefault();
        // Bounds check
        if(targetIndex >=0 && targetIndex<81){
            boxes[targetIndex].focus();
        }
    });
});
reset.addEventListener('click',()=>{
    let boxtext=document.querySelectorAll(".box")
    Array.from(boxtext).forEach(element =>{
        element.innerText="";
    })
    setbox();
    alert("START AGAIN")
})
