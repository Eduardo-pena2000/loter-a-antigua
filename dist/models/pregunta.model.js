"use strict";
var { Schema, model } = require('mongoose');
const PreguntaSchema = Schema({
    orden: {
        type: Number,
        required: true,
    },
    categoria: {
        type: String,
        required: true,
    },
    pregunta: {
        type: String,
        required: true,
    },
    duracion: {
        type: Number,
        required: true,
        default: 10
    },
    respuesta: {
        type: String,
        required: true,
    },
    respuestas: {
        type: [String],
        required: true,
    },
});
module.exports = model('Preguntas', PreguntaSchema);
