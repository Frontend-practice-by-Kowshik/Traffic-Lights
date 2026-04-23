let greenElem=document.getElementById("green");
let orangeElem=document.getElementById("orange");
let redElem=document.getElementById("red");

function greenFun(){
    greenElem.style.backgroundColor="green";
    orangeElem.style.backgroundColor="";
    redElem.style.backgroundColor="";
}
function orangeFun(){
    orangeElem.style.backgroundColor="orange";
    redElem.style.backgroundColor="";
    greenElem.style.backgroundColor="";
}
function redFun(){
    redElem.style.backgroundColor="red";
    greenElem.style.backgroundColor="";
    orangeElem.style.backgroundColor="";
}
function resetFun(){
    redElem.style.backgroundColor = "";
    greenElem.style.backgroundColor = "";
    orangeElem.style.backgroundColor = "";
}
