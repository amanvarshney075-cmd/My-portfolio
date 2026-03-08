/* ===============================
   Typing Animation
================================ */

const text = "Aman Varshney";
let index = 0;

function type(){

if(index < text.length){

document.querySelector(".typing").innerHTML += text.charAt(index);

index++;

setTimeout(type,120);

}

}

type();



/* ===============================
   Particles Background
================================ */

particlesJS("particles-js",{

particles:{

number:{value:100},

color:{value:"#ffffff"},

shape:{type:"circle"},

size:{value:3},

line_linked:{
enable:true,
distance:150,
color:"#ff0000",
opacity:0.5,
width:1
},

move:{
enable:true,
speed:2
}

}

});



/* ===============================
   Scroll Reveal Animation
================================ */

function reveal(){

let reveals = document.querySelectorAll(".reveal");

for(let i = 0; i < reveals.length; i++){

let windowHeight = window.innerHeight;

let elementTop = reveals[i].getBoundingClientRect().top;

if(elementTop < windowHeight - 100){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll", reveal);