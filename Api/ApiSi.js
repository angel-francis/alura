const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "Api.css";
document.head.appendChild(link);

const klk = document.getElementById("klk");
const cargar = document.getElementById("cargar");
const busqueda = document.getElementById("busqueda");
const mensaje = document.getElementById("mensaje");

let Url = "https://pokeapi.co/api/v2/pokemon/";
klk.innerHTML=``;
function Cargar(){
     fetch(Url).then(res => res.json()).then(data => {
        const {results} = data;
       console.log(results);
       results.map(m => m).filter(m => {
            if(m.name === busqueda.value){
                klk.innerHTML =  `<div>
                                            <ul>
                                                <li>${m.name}</li>
                                            </ul>
                                            <a href="${m.url}">Enlace</a>
                                            </div?`
                                            Limpiar();

            }else{
                mensaje.innerHTML = "Pokemon no encontrado";
            }
        //Limpiar();
        })
    });
}

function Limpiar(){
    mensaje.innerHTML = "";
    busqueda.value = "";
}
   

/*cargar.addEventListener('click',()=>{
    Cargar();
})

function Cargar(){
    klk.innerHTML=``;
    fetch(Url).then(res => res.json()).then(data => {
        const {results} = data;
        console.log(results);
        klk.innerHTML = results.map(m => `<ul><li>${m.name}</li></ul>`)
    });
}*/


