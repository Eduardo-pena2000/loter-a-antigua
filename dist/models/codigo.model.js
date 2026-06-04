"use strict";
var { Schema, model } = require('mongoose');
const CodigoSchema = Schema({
    codigo: {
        type: String,
        required: true,
    },
    tipo: {
        type: String,
        required: true,
        default: 'MONEDAS'
    },
    monedas: {
        type: Number,
        default: 200
    },
    sala: {
        type: String,
        default: ''
    },
});
module.exports = model('Codigo', CodigoSchema);
