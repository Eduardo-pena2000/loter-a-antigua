"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Evento = void 0;
const Respuesta = require('../models/respuesta.model');
const ResumenRespuesta = require('../models/resumenRespuestas.model');
const server_1 = __importDefault(require("./server"));
const persona_1 = __importDefault(require("./persona"));
class Evento {
    constructor() {
        this.encuestaActual = "";
        this.preguntaActual = "";
        this.textoPregunta = "";
        this.noRespuestas = 4;
        this.respuestaCorrecta = 0;
        this.preguntas = [];
        this.arrRespuestas = [];
        this.respuestas = [];
        this.respuestasPreguntaActual = [];
        this.cuenta = [];
        this.persona = new persona_1.default();
        this.personasInicio = 0;
    }
    static get instance() {
        return this._intance || (this._intance = new this());
    }
    setPersonas(personas) {
        this.persona = personas;
    }
    setPersonasInicio() {
        this.personasInicio = this.persona.getNoPersonas();
    }
    setSinContestar() {
        this.cuenta[this.cuenta.length - 1] = this.persona.getNoPersonas();
    }
    getNoPersonasInicio() {
        return this.personasInicio;
    }
    getEncuesta() {
        return this.encuestaActual;
    }
    setEncuesta(idEncuesta) {
        server_1.default.instance.encuesta = idEncuesta;
        return this.encuestaActual = idEncuesta;
    }
    getNoRespuestas() {
        return this.noRespuestas;
    }
    setNoRespuestas(numero) {
        this.cuenta = [];
        for (var i = 0; i < numero; i++) {
            this.cuenta[i] = 0;
        }
        this.cuenta[numero] = 0;
        return this.noRespuestas = numero;
    }
    getPreguntas() {
        return this.preguntas;
    }
    getRespuestas() {
        return this.respuestas;
    }
    getPreguntaActual() {
        return this.preguntaActual;
    }
    setPreguntaActual(idPregunta) {
        return this.preguntaActual = idPregunta;
    }
    getTextoPreguntaActual() {
        return this.textoPregunta;
    }
    setTextoPreguntaActual(textoPregunta) {
        return this.textoPregunta = textoPregunta;
    }
    setRespuestaCorrecta(respuestaCorrecta) {
        this.respuestaCorrecta = respuestaCorrecta;
    }
    getRespuestaCorrecta() {
        return this.respuestaCorrecta;
    }
    setRespuestas(respuestas) {
        this.arrRespuestas = respuestas;
    }
    getArrRespuestas() {
        return this.arrRespuestas;
    }
    desactivarPreguntaActual() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const resultados = new ResumenRespuesta();
                resultados.idEncuesta = this.encuestaActual;
                resultados.idPregunta = this.preguntaActual;
                resultados.correcta = this.respuestaCorrecta;
                resultados.pregunta = this.textoPregunta;
                resultados.respuestas = [...this.arrRespuestas, "S/C"];
                resultados.resultados = [...this.cuenta];
                resultados.respuestasUsuario = [...this.respuestasPreguntaActual];
                resultados.usuariosActivos = this.personasInicio;
                yield resultados.save();
            }
            catch (error) {
                console.log(error);
            }
            finally {
                this.preguntaActual = '';
                this.respuestasPreguntaActual = [];
            }
        });
    }
    putPregunta(idPregunta) {
        this.preguntas.push(idPregunta);
        this.preguntaActual = idPregunta;
    }
    putRespuesta(idEncuesta, idPregunta, idUsuario, respuesta) {
        this.respuestas.push({ idEncuesta, idPregunta, idUsuario, respuesta });
        this.respuestasPreguntaActual.push({ idUsuario, respuesta });
        this.guardarRespuestaDB(idUsuario, idEncuesta, idPregunta, respuesta);
        let nivel = Number(respuesta);
        this.cuenta[nivel] = this.cuenta[nivel] + 1;
        this.cuenta[this.cuenta.length - 1] = this.cuenta[this.cuenta.length - 1] - 1;
        this.emitirResultados();
    }
    emitirResultados() {
        server_1.default.instance.io.emit('resultados-pregunta', this.cuenta);
    }
    guardarRespuestaDB(idUsuario, idEncuesta, idPregunta, respuesta) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const respuestaDB = new Respuesta();
                respuestaDB.idUsuario = idUsuario;
                respuestaDB.idEncuesta = idEncuesta;
                respuestaDB.idPregunta = idPregunta;
                respuestaDB.respuesta = respuesta;
                yield respuestaDB.save();
            }
            catch (error) {
                console.log(error);
            }
        });
    }
}
exports.Evento = Evento;
