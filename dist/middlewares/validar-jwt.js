"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtValido = void 0;
const jwt = require('jsonwebtoken');
const validarJWT = (req, res, next) => {
    console.log("validar-jwt | validarJWT");
    // Leer el Token
    const token = req.header('x-token');
    if (!token) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    }
    try {
        const { uid } = jwt.verify(token, process.env.JWT_SECRET);
        req.uid = uid;
        next();
    }
    catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido',
            error
        });
    }
};
const jwtValido = (token) => {
    console.log("validar-jwt | jwtValido");
    let estatus = false;
    let idUsuario = '';
    try {
        const { uid } = jwt.verify(token, process.env.JWT_SECRET);
        idUsuario = uid;
        estatus = true;
    }
    catch (error) {
    }
    return {
        estatus,
        idUsuario: idUsuario
    };
};
exports.jwtValido = jwtValido;
module.exports = {
    validarJWT,
    jwtValido: exports.jwtValido,
};
