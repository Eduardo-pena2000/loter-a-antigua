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
exports.eliminaCodigo = exports.generarCodigo = exports.cambiarCodigo = exports.getCodigos = void 0;
const { response } = require('express');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt');
const { jwt } = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
var jwtDecode = require('jwt-decode');
const nanoid_1 = require("nanoid");
const Codigo = require('../models/codigo.model');
const Jugador = require('../models/jugador.model');
const getCodigos = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('codigos.ts - getCodigos ');
    const codigos = yield Codigo.find({});
    res.json({
        ok: true,
        codigos
    });
});
exports.getCodigos = getCodigos;
const cambiarCodigo = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('codigos.ts - getCodigo ');
    try {
        const { codigo } = req.body;
        const uid = req.uid; //Este valor viene del JWT
        console.log('codigo', codigo);
        console.log('uid', uid);
        const codigoBD = yield Codigo.findOne({ codigo: codigo });
        if (!codigoBD) {
            return res.json({
                ok: false,
                msg: 'Código no encontrado'
            });
        }
        const jugador = yield Jugador.findById(uid);
        if (!jugador) {
            return res.json({
                ok: false,
                msg: 'El jugador no existe'
            });
        }
        if (codigoBD.tipo == 'VIP') {
            jugador.tipo = 'VIP';
        }
        else {
            jugador.monedas = jugador.monedas + codigoBD.monedas;
        }
        yield jugador.save();
        const token = yield generarJWT(jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas);
        yield Codigo.findByIdAndDelete(codigoBD._id);
        res.json({
            ok: true,
            msg: 'Código cambiado correctamente',
            token
        });
    }
    catch (error) {
        //console.log(error); 
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
});
exports.cambiarCodigo = cambiarCodigo;
const generarCodigo = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('codigos.ts - generarCodigo ');
    const { tipo, monedas } = req.body;
    let codigoNuevo = new Codigo();
    codigoNuevo.codigo = '';
    codigoNuevo.tipo = 'MONEDAS';
    codigoNuevo.monedas = monedas || 200;
    if (tipo == 'VIP') {
        codigoNuevo.tipo = 'VIP';
    }
    let idExistente = false;
    do {
        idExistente = false;
        let nanoid = yield (0, nanoid_1.customAlphabet)('1234567890ABCDEFGH', 6);
        codigoNuevo.codigo = '' + nanoid();
        const codigosExistentes = yield Codigo.findOne({ codigo: codigoNuevo.codigo });
        if (codigosExistentes) {
            idExistente = true;
        }
    } while (idExistente);
    yield codigoNuevo.save();
    res.json({
        ok: true,
        codigo: codigoNuevo
    });
});
exports.generarCodigo = generarCodigo;
const eliminaCodigo = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('codigos.ts - eliminaCodigo ');
    const codigo = req.params.id;
    const codigos = yield Codigo.findById(codigo);
    if (!codigos) {
        return res.status(400).json({
            ok: false,
            msg: 'Código no encontrado'
        });
    }
    yield Codigo.findByIdAndDelete(codigo);
    res.json({
        ok: true,
        msg: 'Código eliminado encontrado' + codigo
    });
});
exports.eliminaCodigo = eliminaCodigo;
module.exports = {
    getCodigos: exports.getCodigos,
    cambiarCodigo: exports.cambiarCodigo,
    generarCodigo: exports.generarCodigo,
    eliminaCodigo: exports.eliminaCodigo,
};
