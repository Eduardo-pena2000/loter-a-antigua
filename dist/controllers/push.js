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
exports.crearNotificacion = exports.getNotificaciones = void 0;
const { response } = require('express');
const Notificacion = require('../models/notificacion.model');
const getNotificaciones = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Push - getNotificaciones');
    try {
        const notificaciones = yield Notificacion.find({}).sort({ fecha: 'desc' });
        res.json({
            ok: true,
            notificaciones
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
exports.getNotificaciones = getNotificaciones;
const crearNotificacion = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    console.log('Push | crearNotificacion');
    try {
        const { mensaje, titulo, envia } = req.body;
        const notificacion = new Notificacion(req.body);
        yield notificacion.save();
        res.json({
            ok: true,
            notificacion
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear notificacion'
        });
    }
});
exports.crearNotificacion = crearNotificacion;
module.exports = {
    getNotificaciones: exports.getNotificaciones,
    crearNotificacion: exports.crearNotificacion,
};
