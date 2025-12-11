

const content = document.getElementById("content");
const clave = document.getElementById("clave");
const entrada = document.getElementById("entrada");


let letras = "abcdefghijklmnopqrstvwxyz";
let numeros = "0123456789";
let int = letras + numeros;

function Generar(){
    const clave = document.getElementById("clave");
    let pasaje = "";
    const cantidad = 8;
    pasaje += numeros[Math.floor(Math.random() * numeros.length)];
    pasaje += letras[Math.floor(Math.random() * letras.length)];

    while(cantidad > pasaje.length){
        pasaje += int[Math.floor(Math.random() * int.length)]
        clave.innerHTML = entrada.value + pasaje;
    }


}