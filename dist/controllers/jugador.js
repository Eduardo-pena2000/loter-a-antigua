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
exports.getGoogleData = exports.getFBData = exports.borrarJugador = exports.renewToken = exports.actualizarMonedasJugadorToken = exports.actualizarDatosJugadorToken = exports.actualizaContrasenaJugadorURL = exports.actualizarDatosJugadorURL = exports.getDatosJugadorURL = exports.getDatosJugadorToken = exports.loginJugador = exports.crearJugadorAdmin = exports.crearJugador = exports.pruebaConexion = void 0;
const { response } = require('express');
const bcrypt = require('bcryptjs');
const axios = require('axios');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt');
//Jugadores
const Jugador = require('../models/jugador.model');
const pruebaConexion = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
});
exports.pruebaConexion = pruebaConexion;
const crearJugador = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | crearJugador');
    try {
        //Validamos existencia
        const { email, password } = req.body;
        const existeEmail = yield Jugador.findOne({ email });
        if (existeEmail) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }
        const jugador = new Jugador(req.body);
        jugador.tipo = 'USER'; // VIP es opcion
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugador.password = bcrypt.hashSync(password, salt);
        // Guardar usuario
        yield jugador.save();
        // Generar el TOKEN - JWT
        const token = yield generarJWT(jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas);
        res.json({
            ok: true,
            jugador,
            token
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el usuario'
        });
    }
});
exports.crearJugador = crearJugador;
const crearJugadorAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | crearJugadorAdmin');
    try {
        //Validamos existencia
        const { email, password } = req.body;
        const existeEmail = yield Jugador.findOne({ email });
        if (existeEmail) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }
        const jugador = new Jugador(req.body);
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugador.password = bcrypt.hashSync(password, salt);
        // Guardar usuario
        yield jugador.save();
        // Generar el TOKEN - JWT
        const token = yield generarJWT(jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas);
        res.json({
            ok: true,
            jugador,
            token
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el usuario'
        });
    }
});
exports.crearJugadorAdmin = crearJugadorAdmin;
const loginJugador = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | loginJugador');
    const { email, password } = req.body;
    try {
        // Verificar email
        const jugadorDB = yield Jugador.findOne({ email });
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        // Verificar contraseña    
        const validPassword = Boolean(bcrypt.compareSync(String(password), String(jugadorDB.password)));
        if (!validPassword) {
            return res.status(400).json({
                ok: false,
                msg: 'Contraseña no válida'
            });
        }
        // Generar el TOKEN - JWT
        const token = yield generarJWT(jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas);
        //console.log('jugadorDB', jugadorDB);
        console.log("Contraseña ok");
        return res.json({
            ok: true,
            token,
            tableros: jugadorDB.tableros,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.loginJugador = loginJugador;
const getDatosJugadorToken = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | getDatosJugadorToken');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        delete jugadorDB.password;
        res.json({
            ok: true,
            jugador: jugadorDB
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.getDatosJugadorToken = getDatosJugadorToken;
const getDatosJugadorURL = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | getDatosJugadorURL');
    try {
        const uid = req.params.idJugador; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        delete jugadorDB.password;
        res.json({
            ok: true,
            jugador: jugadorDB
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.getDatosJugadorURL = getDatosJugadorURL;
const actualizarDatosJugadorURL = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | actualizarDatosJugadorURL');
    try {
        const uid = req.params.idJugador;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const { email, nombre, telefono, tipo, monedas } = req.body;
        jugadorDB.email = email;
        jugadorDB.nombre = nombre;
        jugadorDB.telefono = telefono;
        jugadorDB.tipo = tipo;
        jugadorDB.monedas = monedas;
        const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            jugador: jugadorDBActualizado,
            msg: 'Actualizado correctamente'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.actualizarDatosJugadorURL = actualizarDatosJugadorURL;
const actualizaContrasenaJugadorURL = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | actualizaContrasenaJugadorURL');
    try {
        const uid = req.params.idJugador;
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const { password, password2 } = req.body;
        if (password != password2) {
            return res.status(400).json({
                ok: false,
                msg: 'Error en pass'
            });
        }
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugadorDB.password = bcrypt.hashSync(password, salt);
        const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        res.json({
            ok: true,
            jugador: jugadorDBActualizado,
            msg: 'Actualizado correctamente'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.actualizaContrasenaJugadorURL = actualizaContrasenaJugadorURL;
const actualizarDatosJugadorToken = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | actualizarDatosJugadorToken');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        const { email, nombre, telefono } = req.body;
        jugadorDB.email = email;
        jugadorDB.nombre = nombre;
        jugadorDB.telefono = telefono;
        const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
        res.json({
            ok: true,
            jugador: jugadorDBActualizado,
            token: token,
            msg: 'Actualizado correctamente'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.actualizarDatosJugadorToken = actualizarDatosJugadorToken;
const actualizarMonedasJugadorToken = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Jugador | actualizarMonedasJugadorToken');
    try {
        const uid = req.uid; //Este valor viene del JWT
        const jugadorDB = yield Jugador.findById(uid);
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }
        jugadorDB.monedas = jugadorDB.monedas + 200;
        const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(uid, jugadorDB, { new: true });
        const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
        res.json({
            ok: true,
            jugador: jugadorDBActualizado,
            token: token,
            msg: 'Actualizado correctamente'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.actualizarMonedasJugadorToken = actualizarMonedasJugadorToken;
const renewToken = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log("Auth | renewToken");
    const uid = req.uid;
    // Obtener el usuario por UID 
    const jugadorDB = yield Jugador.findById(uid);
    const token = yield generarJWT(jugadorDB._id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas);
    res.json({
        ok: true,
        token,
    });
});
exports.renewToken = renewToken;
const borrarJugador = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    const uid = req.params.idJugador; //id Jugador viene de url
    try {
        const usuarioDB = yield Jugador.findById(uid);
        if (!usuarioDB) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }
        yield Jugador.findByIdAndDelete(uid);
        res.json({
            ok: true,
            msg: 'Jugador eliminado'
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.borrarJugador = borrarJugador;
const getFBData = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log("Auth | getFBData");
    const { token, userID } = req.body;
    axios.get(`https://graph.facebook.com/${userID}?fields=id,name,picture.width(720),birthday,email&access_token=${token}`).then((resp) => __awaiter(void 0, void 0, void 0, function* () {
        let nombre = resp.data.name;
        let email = resp.data.email.toLowerCase();
        // Obtener el usuario por UID 
        const jugadorDB = yield Jugador.findOne({ email });
        if (jugadorDB) {
            const tokenLoteria = yield generarJWT(jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas);
            return res.json({
                ok: true,
                token: tokenLoteria,
            });
        }
        else {
            const jugador = new Jugador({ nombre: nombre, email: email });
            jugador.nombre = nombre;
            jugador.email = email;
            jugador.telefono = '';
            // Encriptar contraseña
            const salt = bcrypt.genSaltSync();
            jugador.password = bcrypt.hashSync('creeMiCuentaConFB_123', salt);
            // Guardar usuario
            yield jugador.save();
            const tokenLoteria = yield generarJWT(jugador.id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas);
            return res.json({
                ok: true,
                token: tokenLoteria,
                fb: res.data
            });
        }
    }))
        .catch((err) => {
        console.log('Error: ', err.message);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador',
            err: err
        });
    });
});
exports.getFBData = getFBData;
const getGoogleData = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log("Auth | getGoogleData");
    const { userID, token, nombre, correo } = req.body;
    try {
        let email = correo.toLowerCase();
        const jugadorDB = yield Jugador.findOne({ email });
        if (jugadorDB) {
            const tokenLoteria = yield generarJWT(jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas);
            return res.json({
                ok: true,
                token: tokenLoteria,
            });
        }
        else {
            const jugador = new Jugador({ nombre: nombre, email: email });
            jugador.nombre = nombre;
            jugador.email = email;
            jugador.telefono = '';
            // Encriptar contraseña
            const salt = bcrypt.genSaltSync();
            jugador.password = bcrypt.hashSync('creeMiCuentaConGoogle_123', salt);
            // Guardar usuario
            yield jugador.save();
            const tokenLoteria = yield generarJWT(jugador.id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas);
            return res.json({
                ok: true,
                token: tokenLoteria,
                fb: res.data
            });
        }
    }
    catch (err) {
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador',
            err: err
        });
    }
});
exports.getGoogleData = getGoogleData;
module.exports = {
    crearJugador: exports.crearJugador,
    crearJugadorAdmin: exports.crearJugadorAdmin,
    loginJugador: exports.loginJugador,
    pruebaConexion: exports.pruebaConexion,
    getDatosJugadorToken: exports.getDatosJugadorToken,
    getDatosJugadorURL: exports.getDatosJugadorURL,
    actualizarDatosJugadorToken: exports.actualizarDatosJugadorToken,
    actualizarDatosJugadorURL: exports.actualizarDatosJugadorURL,
    borrarJugador: exports.borrarJugador,
    actualizarMonedasJugadorToken: exports.actualizarMonedasJugadorToken,
    actualizaContrasenaJugadorURL: exports.actualizaContrasenaJugadorURL,
    renewToken: exports.renewToken,
    getFBData: exports.getFBData,
    getGoogleData: exports.getGoogleData,
};
