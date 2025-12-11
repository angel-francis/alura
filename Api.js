
const pulsar = document.getElementById("pulsar");

const pulsar2 = document.getElementById("pulsar2");


const img = document.getElementById("img");

let imagen = ["https://www.zeitverschiebung.net/img/flag-icon-css/flags/4x3/do.svg",
    "https://m.24timezones.com/static_images/cities/es/santo_domingo.png",
    "https://www.simvim.org/wp-content/uploads/2019/04/Repubblica-Dominicana.jpg"
];

/*img.innerHTML = ``;
imagen.forEach(element =>{

    img.innerHTML += `
    <head>
    <link rel="stylesheet" href="Api.css">
     </head>
    <div class="klk">
        <img src="${element}"/>
    </div>`
});*/
    let index = 0;
function Mostrar(){
    img.innerHTML = `<img style="transition: 2s ease all;" src="${imagen[index]}"/>`
}

Mostrar();

function Mover(){
     index = (index+1) % imagen.length
    Mostrar();
}
Mover();
setInterval(Mover, 5000)


pulsar.addEventListener('click',()=>{
    index = (index+1) % imagen.length
    Mostrar();
})


pulsar2.addEventListener('click',()=>{
    index = (index - 1 + imagen.length) % imagen.length
    Mostrar();
})

