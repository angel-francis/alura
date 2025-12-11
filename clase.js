 
 
 class Persona{
            constructor({name, lastname}){
                this.name = name;
                this.lastname = lastname;
            }
            setPersona({name, lastname}){
                this.name = name;
                this.lastname = lastname;
            }
            getPersona(){
                return `Hola ${this.name} ${this.lastname}`;
            }
        }

        let persona = new Persona({name: "Angel", lastname: "Francis"});
        persona.setPersona({name: "Carmelo", lastname: "Antoni"});
        alert(persona.getPersona());

