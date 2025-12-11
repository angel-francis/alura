/*let root = document.getElementById("root");

        let nombre = [];

        function Klk(){
        let entrada1 = document.getElementById("entrada1");
        let entrada2 = document.getElementById("entrada2");

        nombre.push(entrada1.value, entrada2.value);

         Iterar();
         LimpiarInputs();

        }

        function Iterar() {
            root.innerHTML = ``;
            contador=0;
            nombre.forEach(function(element, element2) {
                contador++;
                root.innerHTML += `<ul style="display: flex-wrap: wrap; list-style-type: none; ">
                                    <li>${contador}. ${element}</li>
                                 </ul>`;
            });
        }

        function LimpiarInputs(){
            entrada1.value = ``;
            entrada2.value = ``;
        }*/

       /* let enlace = document.getElementById("enlace");
        function Enla(){
           //window.location = "https://www.youtube.com/watch?v=Fkuw2XZwA7g";
            //enlace.href = "https://www.youtube.com/watch?v=Fkuw2XZwA7g"
        }*/

            //unshitf agregar elemento al array en el inicio, mientras que push los agrega al final
            //shitf elimina elementos del array desde el inicio, mientras que pop lo eliminas desde el final
            /*let array1 =  [1,2,3,"four"];
            let array2 = [5,6,7,"eight"];
            let array3 = array1.concat(array2);
            alert(array3[0] + 2);
             alert(array1.pop());
             //alert(array1.length)*/

             //recorrer un array desde la ultima posicion
            /* let array1 = ["cat", 90, 80, 10, 20, 30, 100, 50, "dog"];
                for(let index= array1.length -1; index >= 0; index--) {
                    alert(`${index} : ${array1[index]}`); // -> 0 : cat -> 1 : 90 -> 2 : 80 -> 3 : 10 -> 4 : 20 -> 5 : 30 -> 6 : 100 -> 7 : 50 -> 8 : dog
                }*/


   /* const img = document.getElementById("imagen");
    const presiona = document.getElementById("presiona");
    const ocultar = document.getElementById("ocultar");

    presiona.addEventListener('click', () =>{
            img.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Juan_pablo_duarte_diez.jpg/250px-Juan_pablo_duarte_diez.jpg";
            img.style.opacity = "100%";
    })

     ocultar.addEventListener('click', () =>{
        img.src = "";
        //img.alt = "Imagen de duarte";
    })

    const per = document.getElementById("persona");

    let personas = [{
        nombre: "Angel",
        apelido: "Francis",
        edad: 23
    },
    { nombre: "jULIO",
        apelido: "Brea",
        edad: 55},
        { nombre: "Camilo",
        apelido: "queva",
        edad: 30}
];
 per.innerHTML=``;
let por = personas.filter(persona => {
    if(persona.edad > 25){
        per.innerHTML += `<ul>
                             <li>${persona.nombre} - ${persona.apelido} - ${persona.edad}</li>
                        </ul>`;
    }});








//alert(por);


//let frutas =  ["Cereza","Zapote","Mango","Abocado"];
let numeros = [10,9,8,7,6,5,4,3,2,1,0];
numeros.sort((a,b)=>{
    if(a<b){
        return -1;
    }else if(a === b){
        return 1;
    }else{
        return 0;
    }
})*/
//alert(numeros[1]);

//alert(frutas.sort());


/*el primere parametro accumulator de la funcion anidada, es el elemento 0 del array, mientras que el segundo
parametro es el resto del array*/
/*let numbers = [10, 20, 30, 50, 80, 90, 100]; // -> [10, 20, 30, 50, 80, 90, 100]
let sum = numbers.reduce((accumulator, item) => accumulator + item);
console.log(sum); // -> 380*/

let klk = Array(9).fill(null);

klk.forEach(klk =>{
    console.log(klk);
});


