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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validarJWTb = exports.crearAdmin = exports.renewTokenAdmin = exports.validarTokenAlumno = exports.loginAdmin = exports.borrarUsuario = exports.actualizarUsuario = exports.getJugadores = exports.getUsuario = exports.getUsuarios = void 0;
const { response } = require('express');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt');
const { jwt } = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
var jwtDecode = require('jwt-decode');
const Jugador = require('../models/jugador.model');
const Admin = require('../models/admin.model');
const getUsuarios = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('admin.ts - getUsuarios ');
    const usuarios = yield Admin.find({}, 'nombre email uid');
    res.json({
        ok: true,
        usuarios
    });
});
exports.getUsuarios = getUsuarios;
const getUsuario = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('admin.ts - getUsuarios ');
    const usuarios = yield Admin.find({}, 'nombre email uid');
    res.json({
        ok: true,
        usuarios
    });
});
exports.getUsuario = getUsuario;
const getJugadores = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('admin.ts - getJugadores ');
    const desde = Number(req.query.desde) || 0;
    const jugadores = yield Jugador.find({}, 'nombre email telefono monedas tipo ');
    res.json({
        ok: true,
        jugadores
    });
});
exports.getJugadores = getJugadores;
const actualizarUsuario = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    // TODO: Validar token y comprobar si es el usuario correcto
    const uid = req.params.id;
    try {
        const usuarioDB = yield Admin.findById(uid);
        if (!usuarioDB) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }
        // Actualizaciones
        const _a = req.body, { password, google, email } = _a, campos = __rest(_a, ["password", "google", "email"]);
        if (usuarioDB.email !== email) {
            const existeEmail = yield Admin.findOne({ email });
            if (existeEmail) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Ya existe un usuario con ese email'
                });
            }
        }
        if (!usuarioDB.google) {
            campos.email = email;
        }
        else if (usuarioDB.email !== email) {
            return res.status(400).json({
                ok: false,
                msg: 'Usuario de google no pueden cambiar su correo'
            });
        }
        const usuarioActualizado = yield Admin.findByIdAndUpdate(uid, campos, { new: true });
        res.json({
            ok: true,
            usuario: usuarioActualizado
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado'
        });
    }
});
exports.actualizarUsuario = actualizarUsuario;
const borrarUsuario = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    const uid = req.params.id;
    try {
        const usuarioDB = yield Admin.findById(uid);
        if (!usuarioDB) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }
        yield Admin.findByIdAndDelete(uid);
        res.json({
            ok: true,
            msg: 'Usuario eliminado'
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
exports.borrarUsuario = borrarUsuario;
const loginAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    const { email, password } = req.body;
    try {
        // Verificar email
        const usuarioDB = yield Admin.findOne({ email });
        if (!usuarioDB) {
            return res.status(404).json({
                ok: false,
                msg: 'Email no encontrado'
            });
        }
        // Verificar contraseña    
        const validPassword = Boolean(bcrypt.compareSync(String(password), String(usuarioDB.password)));
        if (!validPassword) {
            return res.status(400).json({
                ok: false,
                msg: 'Contraseña no válida'
            });
        }
        // Generar el TOKEN - JWT
        const token = yield generarJWT(usuarioDB.id);
        res.json({
            ok: true,
            token,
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
exports.loginAdmin = loginAdmin;
const validarTokenAlumno = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    return res.status(200).json({
        ok: true,
        msg: 'Pasa por pruebas'
    });
    const tokena = req.headers['x-token']; //
    if (!tokena) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    }
    let uid = req.uid;
    try {
        validarJWTAdmin(tokena).then((token) => {
            let decoded = jwtDecode(token);
            return decoded;
        }).then((token_d) => __awaiter(void 0, void 0, void 0, function* () {
            const token = yield generarJWT(token_d.uid);
            // Obtener el usuario por UID
            const usuario = yield Admin.findById(token_d.uid);
            res.json({
                ok: true,
                token,
                usuario,
                //menu: getMenuFrontEnd( usuario.role )
            });
        }))
            .catch((err) => {
            return res.status(401).json({
                ok: false,
                msg: 'Token no válido.',
                err
            });
        });
    }
    catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido.',
            error
        });
    }
});
exports.validarTokenAlumno = validarTokenAlumno;
const renewTokenAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    const tokena = req.headers['x-token']; //
    if (!tokena) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    }
    let uid = req.uid;
    try {
        validarJWTAdmin(tokena).then((token) => {
            let decoded = jwtDecode(token);
            return decoded;
        }).then((token_d) => __awaiter(void 0, void 0, void 0, function* () {
            const token = yield generarJWT(token_d.uid);
            // Obtener el usuario por UID
            const usuario = yield Admin.findById(token_d.uid);
            res.json({
                ok: true,
                token,
                usuario,
                //menu: getMenuFrontEnd( usuario.role )
            });
        }))
            .catch((err) => {
            return res.status(401).json({
                ok: false,
                msg: 'Token no válido.',
                err
            });
        });
    }
    catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido.',
            error
        });
    }
});
exports.renewTokenAdmin = renewTokenAdmin;
const crearAdmin = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    const { email, password } = req.body;
    try {
        const existeEmail = yield Admin.findOne({ email });
        if (existeEmail) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }
        const admin = new Admin(req.body);
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        admin.password = bcrypt.hashSync(password, salt);
        // Guardar usuario
        yield admin.save();
        // Generar el TOKEN - JWT
        const token = yield generarJWT(admin.id);
        res.json({
            ok: true,
            usuario: admin,
            token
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
exports.crearAdmin = crearAdmin;
const validarJWTb = (req, res, next) => {
    console.log("Validar JWT");
    // Leer el Token
    const token = req.headers('x-token'); //
    console.log(token);
    next();
};
exports.validarJWTb = validarJWTb;
module.exports = {
    getUsuarios: exports.getUsuarios,
    getUsuario: exports.getUsuario,
    actualizarUsuario: exports.actualizarUsuario,
    borrarUsuario: exports.borrarUsuario,
    loginAdmin: exports.loginAdmin,
    renewTokenAdmin: exports.renewTokenAdmin,
    crearAdmin: exports.crearAdmin,
    validarTokenAlumno: exports.validarTokenAlumno,
    getJugadores: exports.getJugadores,
};
