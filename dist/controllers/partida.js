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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJugadoresPartida = void 0;
const { response } = require('express');
const bcrypt = require('bcryptjs');
const axios = require('axios');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt');
//Jugadores
const Jugador = require('../models/jugador.model');
const PartidaVip = require('../models/partidavip.model');
const getJugadoresPartida = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('partida.ts - getJugadoresPartida');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const idSala = req.params.idSala;
        const partida = yield PartidaVip.findById(idSala).populate(' inscritos.idJugador ', '_id nombre email tableros');
        if (!partida) {
            return res.status(400).json({
                ok: false,
                msg: 'No existe la partida ' + idSala
            });
        }
        return res.json({
            ok: true,
            inscritos: partida.inscritos
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error al traer los jugadores '
        });
    }
});
exports.getJugadoresPartida = getJugadoresPartida;
module.exports = {
    getJugadoresPartida: exports.getJugadoresPartida
};
