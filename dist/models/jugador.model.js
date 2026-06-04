"use strict";
var { Schema, model } = require('mongoose');
const JugadorSchema = Schema({
    nombre: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    telefono: {
        type: Number
    },
    password: {
        type: String,
        required: true,
    },
    monedas: {
        type: Number,
        default: 200
    },
    tipo: {
        type: String,
        required: true,
        default: 'USER'
    },
    tableros: {
        type: [{
                idTablero: {
                    type: String,
                    default: ''
                },
                cartas: {
                    type: [String],
                    required: true
                }
            }]
    }
});
module.exports = model('Jugador', JugadorSchema);
