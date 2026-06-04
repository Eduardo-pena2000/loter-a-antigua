"use strict";
var { Schema, model } = require('mongoose');
var { Jugador } = require('./jugador.model');
const PartidVipSchema = Schema({
    idPartida: {
        type: String,
        required: true
    },
    nombre: {
        type: String,
        required: true
    },
    costo: {
        type: Number,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    inscritos: {
        type: [{
                idJugador: {
                    type: Schema.Types.ObjectId,
                    ref: 'Jugador',
                },
                tableros: {
                    type: Number,
                    required: true,
                    default: 2
                },
                tablerosRegistrados: {
                    type: [Schema.Types.ObjectId],
                    ref: 'Tablero'
                },
            }]
    },
    tipoPartida: {
        type: String,
        required: true,
        default: 'A'
    },
    tiempoTirada: {
        type: String,
        required: true,
        default: 'A'
    },
    totalTiradas: {
        type: String,
        required: true,
        default: 'A'
    },
    porcentaje: {
        type: Number,
        required: true,
        default: 20
    },
    tiradas: {
        type: [{
                idTirada: {
                    type: String,
                    required: true,
                },
                tipoPartida: {
                    type: String,
                    required: true,
                    default: 'A'
                },
                tiempoTirada: {
                    type: String,
                    required: true,
                    default: 'A'
                },
                gananciaTirada: {
                    type: Number,
                    required: true,
                    default: 0
                },
            }]
    },
    ganadores: {
        type: [{
                idJugador: {
                    type: Schema.Types.ObjectId,
                    ref: 'Jugador',
                },
                partida: {
                    type: Number,
                },
                victoria: {
                    type: String,
                },
                tablero: {
                    type: [String],
                },
                cartas: {
                    type: [String],
                },
                cartasGanadoras: {
                    type: [String],
                },
                tipoJuego: {
                    type: String,
                }
            }]
    }
});
module.exports = model('PartidaVip', PartidVipSchema);
