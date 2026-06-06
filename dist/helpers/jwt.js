"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarJWTAdmin = exports.generarJWT = exports.generarTokenUsuario = exports.validarJWTAdmin = void 0;
const jwt = require('jsonwebtoken');
exports.validarJWTAdmin = (tokena) => {
    return new Promise((resolve, reject) => {
        try {
            jwt.verify(tokena, process.env.JWT_SECRET);
            resolve(tokena);
        }
        catch (error) {
            reject(false);
        }
    });
};
exports.generarTokenUsuario = (usuario) => {
    return new Promise((resolve, reject) => {
        const payload = {
            uid: usuario._id,
            eid: usuario.tipo,
            email: usuario.email,
            nombre: usuario.nombre,
            monedas: usuario.monedas,
        };
        jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, (err, token) => {
            if (err) {
                console.log(err);
                reject('No se pudo generar el JWT');
            }
            else {
                resolve(token);
            }
        });
    });
};
exports.generarJWT = (uid, eid, email, nombre, monedas) => {
    return new Promise((resolve, reject) => {
        const payload = {
            uid,
            eid,
            email,
            nombre,
            monedas,
        };
        jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, (err, token) => {
            if (err) {
                console.log(err);
                reject('No se pudo generar el JWT');
            }
            else {
                resolve(token);
            }
        });
    });
};
exports.generarJWTAdmin = (uid) => {
    return new Promise((resolve, reject) => {
        const payload = {
            uid,
        };
        jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, (err, token) => {
            if (err) {
                console.log(err);
                reject('No se pudo generar el JWT');
            }
            else {
                resolve(token);
            }
        });
    });
};
module.exports = {
    generarJWT: exports.generarJWT,
    generarJWTAdmin: exports.generarJWTAdmin,
    validarJWTAdmin: exports.validarJWTAdmin,
};
