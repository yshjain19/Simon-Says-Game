let gameseq = [];
let userseq = [];
let started = false;
let level = 0;
let btns = ["yellow", "red", "purple", "green"];
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;
        levelUp();
    }
});

function flash(color) {
    color.classList.add("flash");
    setTimeout(function () {
        color.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userseq.length = 0;
    level++;
    h2.innerText = `Level ${level}`;
    let rannum = Math.floor(Math.random() * 4);
    let rancolor = btns[rannum];
    gameseq.push(rancolor);
    console.log("game:-",gameseq);
    let ranbtn = document.querySelector(`.${rancolor}`);
    flash(ranbtn);
}

// function btnpressed() {
//     let u =0 ;
//     console.log("button was pressed");
//     for(let i=0 ; i<gameseq.length ; i++){
//         // alert("prsed");
//         if(gameseq[i]==userseq[i]){
//             console.log(++u);
//         }
//     }
//     if(u==gameseq.length){
//         levelUp();
//         console.log(u);
//         console.log(gameseq.length);
//     }else{
//         h2.innerText="Game Over Try again !!!!";
//     }
// }
function btnpressed() {
    let idx = userseq.length - 1;

    if (userseq[idx] !== gameseq[idx]) {
        h2.innerHTML = `Game Over!<b> Your score was ${level}<b> <br/>Press any key to restart`;
        document.querySelector("body").classList.add("color");
        setTimeout(function(){
            document.querySelector("body")
            .classList.remove("color");
        },150);
        started = false;
        gameseq.length = 0;
        userseq.length = 0;
        level = 0;
        return;
    }

    if (userseq.length === gameseq.length) {
        setTimeout(levelUp, 500);
    }
}
let allbtns = document.querySelectorAll(".btn");
for (allbtn of allbtns) {
    allbtn.addEventListener("click", function () {
        
        userseq.push(this.style.backgroundColor);
        console.log("user :- ",userseq);
        flash(this);
        btnpressed();
    })
}