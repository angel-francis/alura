//import { estilo } from "./ECurso.js";

let klk = document.getElementById("klk");

let imagen = ["https://www.zeitverschiebung.net/img/flag-icon-css/flags/4x3/do.svg",
    "https://m.24timezones.com/static_images/cities/es/santo_domingo.png",
    "https://www.simvim.org/wp-content/uploads/2019/04/Repubblica-Dominicana.jpg"
];
  let css = estilo;

function Klk2(){
    klk.innerHTML = ``;
    imagen.forEach(element => {
        klk.innerHTML += `<img src="${element}" style="width: 300px; height: 200px";object-fit: cover; object-fit: scale-down;>`;
         //alert("Hola"); object-fit: scale-down;
    });

}
//Klk2();

function Enviar(){
    const img = document.getElementById("url");
    const mensaje = document.getElementById("mensaje");

    let estilo = {
        color: "red",
        color2: "green",
        fontWeight: "bold"
    }

    if(img.value.length === 0){
        mensaje.innerHTML = "Campos vacios";
        mensaje.style.color = estilo.color;
        mensaje.style.fontWeight = estilo.fontWeight;
    }else{
        imagen.push(img.value);
        mensaje.innerHTML = "Imagen agregada satisfactoriamente";
        mensaje.style.color = estilo.color2;
        mensaje.style.fontWeight = estilo.fontWeight;
        img.value = ``;
        Klk2();
    }
}

/*let date1 = new Date(0);
let date2 = new Date(1000*60*60*10);
alert(date1.toUTCString()); // -> Thu, 01 Jan 1970 00:00:00 GMT
alert(date2.toUTCString()); // -> Thu, 01 Jan 1970 10:00:00 GMT*/








/*let str = "Hola mi nombre es Angel";
let array =  str.split(" ");

alert(array[0]);*/






/*class Persona{
    constructor(name){
        this.name = name;
    }
    SayHi(){
        return `${this.name}`
    }

}

class Nacionalidad extends Persona{
    constructor({name, nacio, color}){
        super(name);
        this.nacio = nacio;
        this.color = color;
    }
    RD(){
        alert(`Persona: ${super.SayHi()} Nacionalidad: ${this.nacio}  Color: ${this.color}`);
    }
     SayHi(){
        alert(`Hola ${super.SayHi()}`);
    }
}

//let persona = new Persona("Angel");
let nacio = new Nacionalidad({name: "Angel", nacio: "Dominicano", color: "Negro"});
let nacio1 = new Nacionalidad({name: "Manpu", nacio: "Haitiano", color: "Negrisimo"});

nacio.RD();
nacio1.RD();*/


/*let bool = Boolean();
//alert(typeof bool);

let cantidad = Number();
cantidad = 2;

if(cantidad === 10){
    bool = true;
    alert(bool);
}else{
    bool = false;
    alert(bool);
}*/