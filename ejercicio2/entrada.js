let parrafos = document.getElementsByTagName("p");

for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].innerText = "Texto actualizado dinámicamente";
    console.log(parrafos[i].innerText); 
}