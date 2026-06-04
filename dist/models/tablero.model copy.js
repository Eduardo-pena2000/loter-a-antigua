"use strict";
var { Schema, model } = require('mongoose');
const TableroSchema = Schema({
    idJugador: {
        type: Schema.Types.ObjectId,
        ref: 'Jugador',
        required: true
    },
    cartas: {
        type: [String],
        required: true
    },
});
module.exports = model('Tablero', TableroSchema);
