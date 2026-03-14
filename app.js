let gameSeq=[]; //array to track the sequence of colours flashed in the game
let userSeq=[]; //array to track the sequence of colours flashed by the user

let btns=["yellow","red","purple","green"];

let started=false; //variable to track whether game has started or not where false=not started
let level=0; //initial level
let maxScore=0;

let h2=document.querySelector("h2");
let h3=document.querySelector("h3");

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("game started");
        started=true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[]; //userSeq array is initialised as empty every time levelUp is called
    level++;
    h2.innerText=`Level ${level}`;

    //random btn i.e colour is chosen from btns i.e array of colours (idx 0 - idx 3)
    let randIdx=Math.floor(Math.random()*3);
    let randColour=btns[randIdx];
    let randBtn=document.querySelector(`.${randColour}`);

    //adding random generated colours to the game sequence
    gameSeq.push(randColour);
    gameFlash(randBtn);
}

function btnPress(){
    let btn=this;
    userFlash(btn);

    //adding user pressed button or colour to user seq
    let userColour=btn.getAttribute("id"); //where id=colour
    userSeq.push(userColour);

    checkAns(userSeq.length-1);
}

//matching userSeq with gameSeq
function checkAns(idx){
    if(gameSeq[idx]==userSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelUp(),1000);
        }
    }
    else{
        if(level>maxScore){
            maxScore=level;
        }
        h3.innerText=`Highest Score = ${maxScore}`;
        h2.innerHTML=`Game over! Your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}