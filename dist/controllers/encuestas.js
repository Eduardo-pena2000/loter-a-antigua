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
exports.getResultadosEncuestas = exports.getParticipantesEncuesta = exports.getRespuestasEncuesta = exports.actualizarPregunta = exports.getEstatusActual = exports.getPregunta = exports.getPreguntas = exports.crearPregunta = exports.crearEncuesta = exports.getEncuestas = exports.getEncuestaActiva = void 0;
const server_1 = __importDefault(require("../classes/server"));
const { response } = require('express');
const Encuesta = require('../models/encuesta.model');
const Pregunta = require('../models/pregunta.model');
const Respuesta = require('../models/respuesta.model');
const ResumenRespuestas = require('../models/resumenRespuestas.model');
const Usuario = require('../models/usuario.model');
exports.getEncuestaActiva = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const server = server_1.default.instance;
    res.json({
        ok: true,
        idEncuesta: server.evento.getEncuesta(),
        idPregunta: server.evento.getPreguntaActual()
    });
});
exports.getEncuestas = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const [encuestas] = yield Promise.all([
        Encuesta
            .find({}, 'nombre fecha'),
    ]);
    res.json({
        ok: true,
        encuestas
    });
});
exports.crearEncuesta = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const encuesta = new Encuesta(req.body);
        // Guardar usuario
        yield encuesta.save();
        res.json({
            ok: true,
            encuesta
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        });
    }
});
exports.crearPregunta = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const pregunta = new Pregunta(req.body);
        console.log("Creando pregunta ", pregunta);
        // Guardar usuario
        yield pregunta.save();
        res.json({
            ok: true,
            pregunta
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        });
    }
});
exports.getPreguntas = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const [preguntas] = yield Promise.all([
        Pregunta
            .find({}, '_id orden categoria duracion pregunta respuesta respuestas').sort([["orden", "ascending"]]),
    ]);
    res.json({
        ok: true,
        preguntas
    });
});
exports.getPregunta = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    let idPregunta = req.params.id;
    const pregunta = yield Pregunta.findById(idPregunta, '_id orden categoria duracion pregunta respuesta respuestas');
    res.json({
        ok: true,
        pregunta
    });
});
exports.getEstatusActual = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const server = server_1.default.instance;
    res.json({
        ok: true,
        idEncuesta: server.evento.getEncuesta(),
        idPregunta: server.evento.getPreguntaActual()
    });
});
exports.actualizarPregunta = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const uid = req.params.idPregunta;
    try {
        const preguntaDB = yield Pregunta.findById(uid);
        if (!preguntaDB) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe la pregunta con ese ID'
            });
        }
        // Actualizaciones
        const pregunta = req.body;
        preguntaDB.orden = pregunta.orden;
        preguntaDB.categoria = pregunta.categoria;
        preguntaDB.pregunta = pregunta.pregunta;
        preguntaDB.respuesta = pregunta.respuesta;
        preguntaDB.duracion = pregunta.duracion;
        preguntaDB.respuestas = pregunta.respuestas;
        const preguntaActualizada = yield Pregunta.findByIdAndUpdate(uid, preguntaDB, { new: true, useFindAndModify: false });
        res.json({
            ok: true,
            pregunta: preguntaActualizada
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        });
    }
});
exports.getRespuestasEncuesta = (idEncuesta) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const respuestaDB = yield ResumenRespuestas.aggregate([
            { $match: { idEncuesta: idEncuesta } },
            {
                $sort: { "idPregunta": 1 }
            }
        ]);
        return {
            ok: true,
            respuestas: respuestaDB
        };
    }
    catch (error) {
        console.log(error);
        return {
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        };
    }
});
exports.getParticipantesEncuesta = (idEncuesta) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const usuariosDB = yield Usuario.aggregate([
            { $match: { encuesta: idEncuesta } },
            {
                $sort: { "nombre": 1 }
            }
        ]);
        return {
            ok: true,
            usuarios: usuariosDB
        };
    }
    catch (error) {
        console.log(error);
        return {
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        };
    }
});
exports.getResultadosEncuestas = (req, res = response) => __awaiter(void 0, void 0, void 0, function* () {
    const uid = req.params.idEncuesta;
    try {
        const respuestaDB = yield Respuesta.aggregate([
            { $match: { idEncuesta: uid } },
            {
                "$group": { _id: { idPregunta: "$idPregunta", respuesta: "$respuesta" }, count: { $sum: 1 } }
            },
            {
                $sort: { "_id.idPregunta": 1, "_id.respuesta": 1 }
            }
        ]);
        if (!respuestaDB) {
            return res.status(404).json({
                ok: false,
                msg: 'No existen resultados con ese ID'
            });
        }
        const [preguntas] = yield Promise.all([
            Pregunta
                .find({}, '_id orden categoria duracion pregunta respuesta respuestas').sort([["_id", "ascending"]]),
        ]);
        let resspuestas = [];
        let respuestas_formato_grafica = [];
        let i = 0;
        let idPreguntaPrev = "";
        respuestaDB.forEach((element) => {
            let posicion = { idPregunta: "", resultados: [{}] };
            let cantidadContestados = { respuesta: "", cuantos: 0 };
            if (element._id.idPregunta != idPreguntaPrev) {
                idPreguntaPrev = element._id.idPregunta;
                posicion.idPregunta = element._id.idPregunta;
                cantidadContestados.respuesta = element._id.respuesta;
                cantidadContestados.cuantos = element.count;
                posicion.resultados = [cantidadContestados];
                resspuestas.push(posicion);
                i++;
            }
            else {
                cantidadContestados.respuesta = element._id.respuesta;
                cantidadContestados.cuantos = element.count;
                resspuestas[i - 1].resultados.push(cantidadContestados);
            }
        });
        for (let i = 0; i < preguntas.length; i++) {
            let arreglo_ceros = Array(preguntas[i].respuestas.length).fill(0);
            arreglo_ceros.push(0);
            respuestas_formato_grafica[i] = { pregunta: preguntas[i], solucion: arreglo_ceros, contestados: 0 };
            for (let j = 0; j < resspuestas.length; j++) {
                if (resspuestas[j].idPregunta == preguntas[i]._id) {
                    for (let h = 0; h < resspuestas[j].resultados.length; h++) {
                        respuestas_formato_grafica[i].solucion[parseInt(resspuestas[j].resultados[h].respuesta)] = resspuestas[j].resultados[h].cuantos;
                        respuestas_formato_grafica[i].contestados += resspuestas[j].resultados[h].cuantos;
                    }
                }
            }
        }
        res.json({
            ok: true,
            respuestas: respuestas_formato_grafica
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs',
            error
        });
    }
});
const guardarRespuestaMongo = (idUsuario, idEncuesta, idPregunta, respuesta) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //const respuestaDB = new Respuesta(idUsuario,idEncuesta,idPregunta,respuesta);  
        // Guardar usuario
        //respuestaDB.idUsuario = idUsuario;
        //respuestaDB.idEncuesta = idEncuesta;
        //respuestaDB.idPregunta = idPregunta;
        //respuestaDB.respuesta = respuesta;
        console.log("Guardando respuesta ");
        //await respuestaDB.save();  
        //console.log("Se guardo respuesta ", respuestaDB);
    }
    catch (error) {
        console.log(error);
    }
});
module.exports = {
    getEncuestaActiva: exports.getEncuestaActiva,
    getEncuestas: exports.getEncuestas,
    crearEncuesta: exports.crearEncuesta,
    crearPregunta: exports.crearPregunta,
    getPreguntas: exports.getPreguntas,
    getPregunta: exports.getPregunta,
    getEstatusActual: exports.getEstatusActual,
    actualizarPregunta: exports.actualizarPregunta,
    guardarRespuestaMongo,
    getResultadosEncuestas: exports.getResultadosEncuestas,
    getRespuestasEncuesta: exports.getRespuestasEncuesta,
    getParticipantesEncuesta: exports.getParticipantesEncuesta
};
