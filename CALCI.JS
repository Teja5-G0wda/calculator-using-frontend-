let screen = document.querySelector(".screen input");

let buttons = document.querySelectorAll(".btns button");

let clearBtn = document.getElementById("clear");
let allClearBtn = document.getElementById("allclear");
let equalsBtn = document.getElementById("equals-btn");

buttons.forEach(function(button){

button.addEventListener("click", function(){

let value = button.innerText;

if(value === "="){
try{
screen.value = eval(screen.value);
}
catch{
screen.value = "Error";
}
}

else if(value === "clear"){
screen.value = screen.value.slice(0,-1);
}

else if(value === "all clear"){
screen.value = "";
}

else{
screen.value += value;
}

});

});
