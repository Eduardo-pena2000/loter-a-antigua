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
exports.actualizarPassRestore = exports.restoreMail = exports.sendMail = void 0;
const { response } = require('express');
var nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const nanoid_1 = require("nanoid");
const Recuperacion = require('../models/recuperacion.model');
const Jugador = require('../models/jugador.model');
// email sender function
const sendMail = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    // Definimos el transporter
    console.log('Mail - sendMail');
    console.log('Mail', process.env.MAIL, 'Pass', process.env.MAIL_PASS);
    try {
        const { correo } = req.body;
        const jugadorDB = yield Jugador.findOne({ email: correo });
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'No tenemos registrado ese correo'
            });
        }
        var transporter = nodemailer.createTransport({
            pool: true,
            host: process.env.MAIL_SERVIDOR,
            port: process.env.MAIL_PUERTO,
            secure: false, // upgrade later with STARTTLS
            auth: {
                user: process.env.MAIL,
                pass: process.env.MAIL_PASS
            },
            tls: {
                rejectUnauthorized: false
            }
        });
        // Definimos el email
        let nanoid = yield (0, nanoid_1.customAlphabet)('1234567890ABCDEFGH', 6);
        let codigo = '' + nanoid();
        var mailOptions = {
            from: '"' + process.env.MAIL_NAME + '" <' + process.env.MAIL + '>',
            to: correo || '',
            subject: 'Recupera tu contraseña',
            text: 'El código que debes introducir en tu aplicación, para actualizar tu contraseña, es:  ' + codigo + ' \nÚnicamente será válido 24 horas.',
            html: 'El código que debes introducir en tu aplicación, para actualizar tu contraseña, es:  <b>' + codigo + '</b><br/>Únicamente será válido 24 horas.',
        };
        let recuperacion = new Recuperacion();
        recuperacion.token = codigo;
        recuperacion.correo = correo;
        recuperacion.createdAt = new Date();
        var manana = new Date();
        manana.setDate(manana.getDate() + 1);
        recuperacion.expires = manana;
        yield recuperacion.save();
        yield Recuperacion.deleteMany({ expires: { $lt: new Date() } });
        // Enviamos el email
        transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
                console.log(error);
                res.status(500).json({
                    ok: false,
                    msg: error.message
                });
            }
            else {
                console.log("Email sent");
                res.json({
                    ok: true,
                    msg: 'Correo enviado'
                });
            }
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
exports.sendMail = sendMail;
const restoreMail = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    try {
        const { correo, token } = req.body;
        console.log('body', req.body);
        let resultado = yield Recuperacion.findOne({ $and: [
                { correo: correo },
                { token: token },
                { expires: { $gt: new Date() }
                }
            ] });
        console.log(resultado);
        if (!resultado) {
            return res.status(404).json({
                ok: true,
                msg: 'No coincide la información',
            });
        }
        console.log('Coinciden', correo, token);
        res.json({
            ok: true,
            msg: 'Avanza'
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
exports.restoreMail = restoreMail;
const actualizarPassRestore = (req_1, ...args_1) => __awaiter(void 0, [req_1, ...args_1], void 0, function* (req, res = response) {
    try {
        const { correo, token, password } = req.body;
        let resultado = yield Recuperacion.findOne({ $and: [
                { correo: correo },
                { token: token },
                { expires: { $gt: new Date() }
                }
            ] });
        if (!resultado) {
            return res.status(404).json({
                ok: true,
                msg: 'No coincide la información',
            });
        }
        const jugadorDB = yield Jugador.findOne({ email: correo });
        if (!jugadorDB) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo no existe'
            });
        }
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugadorDB.password = bcrypt.hashSync(password, salt);
        const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(jugadorDB._id, jugadorDB, { new: true });
        res.json({
            ok: true,
            msg: 'Avanza'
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
exports.actualizarPassRestore = actualizarPassRestore;
module.exports = {
    sendMail: exports.sendMail,
    restoreMail: exports.restoreMail,
    actualizarPassRestore: exports.actualizarPassRestore,
};
