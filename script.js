const up1 = document.querySelector(".up1");
const down1 = document.querySelector(".down1");
let num1 = document.querySelector(".num1");
let count1 = 1;

const up2 = document.querySelector(".up2");
const down2 = document.querySelector(".down2");
let num2 = document.querySelector(".num2");
let count2 = 1;



function more(num){
    num.textContent = Number(num.textContent) + 1;
}

function less(num){
    if(Number(num.textContent) > 1){
    num.textContent = Number(num.textContent) - 1;
    }
}

up1.addEventListener("click", ()=>{more(num1)});
down1.addEventListener("click", ()=>{less(num1)});

up2.addEventListener("click", ()=>{more(num2)});
down2.addEventListener("click", ()=>{less(num2)});

