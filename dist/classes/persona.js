"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Persona {
    constructor() {
        this.personas = [];
    }
    static get instance() {
        return this._intance || (this._intance = new this());
    }
    getNoPersonas() {
        return this.personas.length;
    }
    agregarPersona(idSocket, nombre, idSala) {
        //console.log("Persona agregada");
        let persona = { idSocket, nombre, idSala };
        this.personas.push(persona);
        //console.log("Persona agregada: " , persona);
        return this.personas;
    }
    getPersona(idSocket) {
        let persona = this.personas.filter(persona => persona.idSocket === idSocket)[0];
        return persona;
    }
    setSala(idSocket, idSala) {
        this.personas.filter(persona => persona.idSocket === idSocket)[0].idSala = idSala;
    }
    getPersonas() {
        return this.personas;
    }
    getPersonasPorSala(sala) {
        let personasEnSala = this.personas.filter(persona => persona.sala === sala);
        return personasEnSala;
    }
    borrarPersona(idSocket) {
        //console.log("Se borro a la persona");
        let personaBorrada = this.getPersona(idSocket);
        this.personas = this.personas.filter(persona => persona.idSocket != idSocket);
        return personaBorrada;
    }
    reiniciarPersonas() {
        this.personas = [];
    }
}
exports.default = Persona;
