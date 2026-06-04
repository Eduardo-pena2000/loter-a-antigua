"use strict";
var { Schema, model } = require('mongoose');
//token: string, pregunta: string, repuesta: string
//idEncuesta, idPregunta, correcta, preguntas, respuestas
const ResumenRespuestasSchema = Schema({
    idEncuesta: {
        type: String,
    },
    idPregunta: {
        type: String,
    },
    correcta: {
        type: Number,
    },
    pregunta: {
        type: String,
    },
    respuestas: {
        type: [String],
    },
    usuariosActivos: {
        type: Number,
    },
    resultados: {
        type: [Number],
    },
    respuestasUsuario: {
        type: [Object]
    }
});
module.exports = model('ResumenRespuestas', ResumenRespuestasSchema);
