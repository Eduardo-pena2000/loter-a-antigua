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
exports.getTablerosJugador = exports.eliminarTableroJugadorAdmin = exports.eliminarTablero = exports.getTableroJugador = exports.editarTableroJugadorAdmin = exports.editarTablero = exports.crearTableroJugadorAdmin = exports.crearTablero = exports.pruebaTablero = void 0;
const { response } = require('express');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt');
const Jugador = require('../models/jugador.model');
const pruebaTablero = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
});
exports.pruebaTablero = pruebaTablero;
const crearTablero = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | crearTablero');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const { cartas } = req.body;
        jugadorDB.tableros.push({ cartas });
        jugadorDB.tableros[jugadorDB.tableros.length - 1]._id;
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tablero: jugadorActualizado.tableros[jugadorActualizado.tableros.length - 1]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.crearTablero = crearTablero;
const crearTableroJugadorAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | crearTableroJugadorAdmin');
    try {
        const { cartas, idUsuario } = req.body;
        const uid = idUsuario; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        jugadorDB.tableros.push({ cartas });
        jugadorDB.tableros[jugadorDB.tableros.length - 1]._id;
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tablero: jugadorActualizado.tableros[jugadorActualizado.tableros.length - 1]
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.crearTableroJugadorAdmin = crearTableroJugadorAdmin;
const editarTablero = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | editarTablero');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const idTablero_actualizar = req.params.idTablero;
        const cartas_actualizar = req.body.cartas;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        for (let i = 0; i < jugadorDB.tableros.length; i++) {
            if (jugadorDB.tableros[i]._id == idTablero_actualizar) {
                jugadorDB.tableros[i].cartas = cartas_actualizar;
            }
        }
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tableros: jugadorActualizado.tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.editarTablero = editarTablero;
const editarTableroJugadorAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | editarTableroJugadorAdmin');
    try {
        const { cartas, idUsuario } = req.body;
        const uid = idUsuario; //Este valor viene del JWT
        const idTablero_actualizar = req.params.idTablero;
        const cartas_actualizar = req.body.cartas;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        for (let i = 0; i < jugadorDB.tableros.length; i++) {
            if (jugadorDB.tableros[i]._id == idTablero_actualizar) {
                jugadorDB.tableros[i].cartas = cartas_actualizar;
            }
        }
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tableros: jugadorActualizado.tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.editarTableroJugadorAdmin = editarTableroJugadorAdmin;
const getTableroJugador = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | getTableroJugador');
    try {
        const idTablero = req.params.idTablero;
        const idJugador = req.params.idJugador;
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(idJugador);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const tableros = jugadorDB.tableros;
        let tablero = [];
        for (let i = 0; i < jugadorDB.tableros.length; i++) {
            if (jugadorDB.tableros[i]._id == idTablero) {
                tablero = jugadorDB.tableros[i].cartas;
            }
        }
        res.json({
            ok: true,
            tablero,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.getTableroJugador = getTableroJugador;
const eliminarTablero = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | eliminarTablero');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const idTablero_eliminar = req.params.idTablero;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        jugadorDB.tableros = jugadorDB.tableros.filter((tabla) => tabla._id != idTablero_eliminar);
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tableros: jugadorActualizado.tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.eliminarTablero = eliminarTablero;
const eliminarTableroJugadorAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | eliminarTableroJugadorAdmin');
    try {
        const idTablero_eliminar = req.params.idTablero;
        const uid = req.params.idJugador;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        jugadorDB.tableros = jugadorDB.tableros.filter((tabla) => tabla._id != idTablero_eliminar);
        const jugadorActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            tableros: jugadorActualizado.tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.eliminarTableroJugadorAdmin = eliminarTableroJugadorAdmin;
const getTablerosJugador = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Tableros | getTablerosJugador');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const tableros = jugadorDB.tableros;
        res.json({
            ok: true,
            tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });
    }
});
exports.getTablerosJugador = getTablerosJugador;
module.exports = {
    pruebaTablero: exports.pruebaTablero,
    crearTablero: exports.crearTablero,
    crearTableroJugadorAdmin: exports.crearTableroJugadorAdmin,
    editarTablero: exports.editarTablero,
    editarTableroJugadorAdmin: exports.editarTableroJugadorAdmin,
    eliminarTablero: exports.eliminarTablero,
    eliminarTableroJugadorAdmin: exports.eliminarTableroJugadorAdmin,
    getTablerosJugador: exports.getTablerosJugador,
    getTableroJugador: exports.getTableroJugador
};
