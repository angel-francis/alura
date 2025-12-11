

/*const string = "anbcdeghijklmnopqrstvwxyz0123456789",
strin2 = "0123456789",
dime = string+strin2;

const eo = document.getElementById("eo");

//alert(numero);
function Hey(){
    //eo.innerHTML = ``;
    numero = "";
    numero += string[Math.floor(Math.random() * string.length)];
    numero += strin2[Math.floor(Math.random() * strin2.length)];
    let klk = 8;

    while(klk > numero.length){
        numero += dime[Math.floor(Math.random() * dime.length)];
        eo.innerHTML = `${numero}`;
    }
}*/



/*for(let hola = 0;hola> numero.length; hola++){
    numero += string[Math.floor(Math.random() * string.length)];
    console.log(numero);
}*/


let contacto = {
    nombre: "Angel",
    apellido: "Francis"
}
// convertir de objecto a formato json
let klk = JSON.stringify(contacto)

console.log(klk);