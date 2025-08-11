const button =document.querySelector(".button1");
const reset =document.querySelector(".button2");
const score1 =document.querySelector(".score1");
const score2 =document.querySelector(".score2");
let userscore=0;
let compscore=0;
const circle=document.querySelectorAll(".circle");
const playgame=(userchoice)=>{
    console.log("userchoice is",userchoice);
    let option=["rock","scissor","paper"];
    let num=Math.floor(Math.random()*3);
    let compchoice=option[num];
    console.log('computer choice is:',compchoice);
    if(userchoice===compchoice){
        console.log("game is draw");
        button.innerText="game is draw";
        button.style.backgroundColor="grey";
    }else if((userchoice==="scissor"&& compchoice==="rock")||(userchoice==="rock"&& compchoice==="paper")||(userchoice==="paper"&& compchoice==="scissor")){
        console.log("computer win the game");
        button.innerText="computer win the game";
        button.style.backgroundColor="red";
        compscore++;
        score2.innerText=`${compscore}`;
    }else{
        console.log("user win the game");
        button.innerText="you win the game";
        button.style.backgroundColor="green";
        userscore++;
        score1.innerText=`${userscore}`;
    }
}
circle.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userchoice=choice.getAttribute("id");
        playgame(userchoice);
    });
});
reset.addEventListener("click",()=>{
    compscore=0;
    score2.innerText=`${compscore}`;
    userscore=0;
    score1.innerText=`${userscore}`;
    
})

