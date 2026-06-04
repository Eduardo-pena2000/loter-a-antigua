"use strict";
var { Schema, model } = require('mongoose');
//token: string, pregunta: string, repuesta: string
const RespuestaSchema = Schema({
    idUsuario: {
        type: String,
    },
    idEncuesta: {
        type: String,
    },
    idPregunta: {
        type: String,
    },
    respuesta: {
        type: String,
    }
});
module.exports = model('Respuesta', RespuestaSchema);
