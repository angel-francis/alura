

let paiss = document.getElementById("ul");
//let mensaje = document.getElementById("mensaje");
const paises = [];


function Enviar(){
    const texto = document.getElementById("texto");
    let mensaje = document.getElementById("mensaje");

    if(texto.value.length === 0){
        mensaje.innerHTML = "Dijite un nombre u objeto";
        mensaje.style.color = "red";
    }else{
        paises.push(texto.value);
        Render();
        mensaje.innerHTML = ``;
        texto.value = ``;
    }
}



function Render(){
     paiss.innerHTML = ``;

    paises.forEach(pais=>{
    const klk = document.createElement("li");
    klk.textContent = pais;
    //let klk = null;
    //klk.innerHTML = `<li>${pais}</li>`;
    
    paiss.appendChild(klk);

});
}
