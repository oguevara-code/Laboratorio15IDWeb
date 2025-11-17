let divs = document.querySelectorAll("div");

let colores = ["red", "blue", "green", "yellow"];
let i = 0;
for (let div of divs){
    div.style.backgroundColor = colores[i++];
}