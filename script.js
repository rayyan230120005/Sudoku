const container=document.querySelector(".container");
for(let i=0;i<=80;i++){
    const box=document.createElement("div");
    box.classList.add("box");
    box.setAttribute("contenteditable","true");
    box.setAttribute("tabindex","0");
    box.dataset.index=i;
    container.appendChild(box);
}
let c=0;
//fn to check win
function checkwin(){

}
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