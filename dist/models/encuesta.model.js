"use strict";
var { Schema, model } = require('mongoose');
const EncuestaSchema = Schema({
    nombre: {
        type: String,
        required: true,
    },
    fecha: {
        type: String,
        required: true,
    },
});
module.exports = model('Encuesta', EncuestaSchema);
