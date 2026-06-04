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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.quitarTableroSalaVIP = exports.agregarTableroSalaVIP = exports.eliminarSalaVIP = exports.actualizarSalaVIP = exports.datosSalaVIP = exports.crearSalaVIP = exports.eliminarJugadorSalaVIP = exports.actualizarJugadorSalaVIP = exports.agregarJugadorSalaVIP = exports.traerJugadoresSalaVIP = exports.traerJugadoresPendientesSalaVIP = exports.traerGanadoresSalaVIP = exports.traerSalaVIP = exports.traerJuegosVipFuturos = exports.traerJuegosVip = exports.traerJuegosFree = void 0;
const nanoid_1 = require("nanoid");
const partida_1 = __importDefault(require("../classes/partida"));
const { response } = require('express');
const PartidaVip = require('../models/partidavip.model');
const Jugador = require('../models/jugador.model');
const traerJuegosFree = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerJuegosFree');
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
});
exports.traerJuegosFree = traerJuegosFree;
const traerJuegosVip = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerJuegosVip');
    try {
        const partidas = yield PartidaVip.find({}).sort({ fecha: 'desc' });
        res.json({
            ok: true,
            partidas
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerJuegosVip = traerJuegosVip;
const traerJuegosVipFuturos = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerJuegosVipFuturos');
    try {
        let idJugador = req.uid; //Viene del token jwt
        var cutoff = new Date();
        //cutoff.setDate(cutoff.getDate()-1);
        cutoff.setHours(cutoff.getHours() - 4);
        const partidas = yield PartidaVip.find({ fecha: { $gt: cutoff } });
        res.json({
            ok: true,
            partidas
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerJuegosVipFuturos = traerJuegosVipFuturos;
const traerSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerSalaVIP');
    try {
        const idSala = req.params.idSala;
        const partida = yield PartidaVip.findById(idSala).populate('inscritos', 'nombre email telefono _id');
        res.json({
            ok: true,
            partida
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerSalaVIP = traerSalaVIP;
const traerGanadoresSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerGanadoresSalaVIP');
    try {
        const idSala = req.params.idSala;
        const partida = yield PartidaVip.findById(idSala).populate('inscritos', 'nombre email telefono _id').populate('ganadores.idJugador', 'nombre email telefono _id');
        res.json({
            ok: true,
            partida
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerGanadoresSalaVIP = traerGanadoresSalaVIP;
const traerJugadoresPendientesSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerJugadoresPendientesSalaVIP');
    try {
        const idSala = req.params.idSala;
        const campo = req.params.campo;
        const partida = yield PartidaVip.find({ _id: idSala, nombre: campo }).populate('inscritos.idJugador', 'nombre email telefono tipo _id');
        //const partida = await PartidaVip.findById(idSala).populate('inscritos.idJugador','nombre email telefono tipo _id');
        res.json({
            ok: true,
            partida
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerJugadoresPendientesSalaVIP = traerJugadoresPendientesSalaVIP;
const traerJugadoresSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - traerJugadoresSalaVIP');
    try {
        const idSala = req.params.idSala;
        const partida = yield PartidaVip.findById(idSala).populate('inscritos.idJugador', 'nombre email telefono tipo _id');
        const jugadoresVIP = yield Jugador.find({ tipo: 'VIP' });
        res.json({
            ok: true,
            partida,
            jugadoresVIP
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.traerJugadoresSalaVIP = traerJugadoresSalaVIP;
const agregarJugadorSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - agregarJugadorSalaVIP');
    try {
        const idPartida = req.params.idSala;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        //const { nombre,  fecha, costo } = req.body; 
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id' + idPartida
            });
        }
        const { correo, tablerosJugador } = req.body;
        const jugador = yield Jugador.findOne({ email: correo });
        if (!jugador) {
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        }
        let jugadorLista = partidaVIP.inscritos.filter((jug) => {
            return jug.idJugador == jugador._id;
        });
        if (jugadorLista.length > 0) {
            return res.status(404).json({
                ok: false,
                msg: 'El jugador ya está registrado en la partida'
            });
        }
        partidaVIP.inscritos.push({ idJugador: jugador._id, tableros: tablerosJugador });
        const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true }).populate('inscritos.idJugador', 'nombre email tipo telefono _id');
        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaActualizada
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.agregarJugadorSalaVIP = agregarJugadorSalaVIP;
const actualizarJugadorSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - actualizarJugadorSalaVIP');
    try {
        const idPartida = req.params.idSala;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        //const { nombre,  fecha, costo } = req.body; 
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id' + idPartida
            });
        }
        const { correo, tablerosJugador } = req.body;
        const jugador = yield Jugador.findOne({ email: correo });
        if (!jugador) {
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        }
        for (let i = 0; i < partidaVIP.inscritos.length; i++) {
            if (partidaVIP.inscritos[i].idJugador.equals(jugador._id)) {
                partidaVIP.inscritos[i].tableros = tablerosJugador;
            }
        }
        const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true }).populate('inscritos.idJugador', 'nombre email tipo telefono _id');
        res.json({
            ok: true,
            mensaje: 'Actualizado correctamente',
            partida: partidaActualizada
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.actualizarJugadorSalaVIP = actualizarJugadorSalaVIP;
const eliminarJugadorSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - eliminarJugadorSalaVIP');
    try {
        const idPartida = req.params.idSala;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        //const { nombre,  fecha, costo } = req.body; 
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id' + idPartida
            });
        }
        const { correo } = req.body;
        const jugador = yield Jugador.findOne({ email: correo });
        if (!jugador) {
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        }
        console.log('A', partidaVIP.inscritos);
        partidaVIP.inscritos = partidaVIP.inscritos.filter((jugadorPartida) => {
            return !jugadorPartida.idJugador.equals(jugador._id);
        });
        console.log('D', partidaVIP.inscritos);
        const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true }).populate('inscritos.idJugador', 'nombre email tipo telefono _id');
        res.json({
            ok: true,
            mensaje: 'Actualizado correctamente',
            partida: partidaActualizada
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.eliminarJugadorSalaVIP = eliminarJugadorSalaVIP;
const crearSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - crearSalaVIP');
    let idPartida = '';
    try {
        //const { nombre,  fecha, costo } = req.body; 
        //PartidaVip
        const partidaVIP = new PartidaVip(req.body.datos);
        partidaVIP.tiradas = req.body.tiradas;
        let claseTiradas = new partida_1.default();
        let claveTirada = claseTiradas.getClaveTirada(partidaVIP.tiradas.length);
        console.log(claveTirada);
        partidaVIP.totalTiradas = claveTirada;
        let nanoid = yield (0, nanoid_1.customAlphabet)('1234567890ABCDEFGH', 8);
        idPartida = '' + nanoid();
        partidaVIP.idPartida = idPartida;
        const fecha = Date.now();
        yield partidaVIP.save();
        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaVIP
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.crearSalaVIP = crearSalaVIP;
const datosSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - datosSalaVIP');
    try {
        const idJugador = req.params.idJugador;
        const idPartida = req.params.idPartida;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id ' + idPartida
            });
        }
        for (let i = 0; i < partidaVIP.inscritos.length; i++) {
            if (idJugador == partidaVIP.inscritos[i].idJugador + '') {
                return res.json({
                    ok: true,
                    mensaje: 'Cargado correctamente',
                    datosJugador: partidaVIP.inscritos[i]
                });
            }
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.datosSalaVIP = datosSalaVIP;
const actualizarSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - actualizarSalaVIP');
    try {
        const idPartida = req.params.idSala;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        //const { nombre,  fecha, costo } = req.body; 
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id' + idPartida
            });
        }
        const tiradas = req.body.tiradas;
        const { nombre, fecha, costo, tipoPartida, tiempoTirada, totalTiradas, porcentaje } = req.body.datos;
        partidaVIP.nombre = nombre;
        partidaVIP.fecha = fecha;
        partidaVIP.costo = costo;
        partidaVIP.tipoPartida = tipoPartida;
        partidaVIP.tiempoTirada = tiempoTirada;
        partidaVIP.totalTiradas = totalTiradas;
        partidaVIP.porcentaje = porcentaje;
        partidaVIP.tiradas = tiradas;
        let claseTiradas = new partida_1.default();
        let claveTirada = claseTiradas.getClaveTirada(partidaVIP.tiradas.length);
        console.log(claveTirada);
        partidaVIP.totalTiradas = claveTirada;
        const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true });
        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaActualizada
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.actualizarSalaVIP = actualizarSalaVIP;
const eliminarSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('salas.ts - eliminarSalaVIP');
    try {
        const idPartida = req.params.idSala;
        const partidaActualizada = yield PartidaVip.findByIdAndDelete(idPartida);
        return res.json({
            ok: true,
            mensaje: 'Eliminado correctamente'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.eliminarSalaVIP = eliminarSalaVIP;
const agregarTableroSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    try {
        const { idPartida, idTablero, idUsuario } = req.body;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id ' + idPartida
            });
        }
        for (let i = 0; i < partidaVIP.inscritos.length; i++) {
            if (idUsuario == partidaVIP.inscritos[i].idJugador + '') {
                partidaVIP.inscritos[i].tablerosRegistrados.push(idTablero);
                const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true });
                return res.json({
                    ok: true,
                    mensaje: 'Actualizado correctamente',
                    datosJugador: partidaActualizada.inscritos[i]
                });
            }
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.agregarTableroSalaVIP = agregarTableroSalaVIP;
const quitarTableroSalaVIP = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    try {
        const { idPartida, idTablero, idUsuario } = req.body;
        const partidaVIP = yield PartidaVip.findById(idPartida);
        if (!partidaVIP) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id ' + idPartida
            });
        }
        for (let i = 0; i < partidaVIP.inscritos.length; i++) {
            if (idUsuario == partidaVIP.inscritos[i].idJugador + '') {
                partidaVIP.inscritos[i].tablerosRegistrados.push(idTablero);
                partidaVIP.inscritos[i].tablerosRegistrados = partidaVIP.inscritos[i].tablerosRegistrados.filter((tablero) => {
                    return tablero != idTablero;
                });
                const partidaActualizada = yield PartidaVip.findByIdAndUpdate(idPartida, partidaVIP, { new: true });
                return res.json({
                    ok: true,
                    mensaje: 'Retirado correctamente',
                    datosJugador: partidaActualizada.inscritos[i]
                });
            }
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
});
exports.quitarTableroSalaVIP = quitarTableroSalaVIP;
module.exports = {
    traerJuegosFree: exports.traerJuegosFree,
    traerJuegosVip: exports.traerJuegosVip,
    traerJuegosVipFuturos: exports.traerJuegosVipFuturos,
    traerJugadoresSalaVIP: exports.traerJugadoresSalaVIP,
    crearSalaVIP: exports.crearSalaVIP,
    traerSalaVIP: exports.traerSalaVIP,
    traerGanadoresSalaVIP: exports.traerGanadoresSalaVIP,
    actualizarSalaVIP: exports.actualizarSalaVIP,
    eliminarSalaVIP: exports.eliminarSalaVIP,
    agregarJugadorSalaVIP: exports.agregarJugadorSalaVIP,
    actualizarJugadorSalaVIP: exports.actualizarJugadorSalaVIP,
    datosSalaVIP: exports.datosSalaVIP,
    eliminarJugadorSalaVIP: exports.eliminarJugadorSalaVIP,
    agregarTableroSalaVIP: exports.agregarTableroSalaVIP,
    quitarTableroSalaVIP: exports.quitarTableroSalaVIP,
};
