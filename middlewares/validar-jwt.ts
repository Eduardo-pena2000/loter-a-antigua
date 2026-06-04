
import { Request, Response, NextFunction } from "express";
const jwt = require('jsonwebtoken'); 
 
const validarJWT = ( req:any , res:Response, next: NextFunction ) => {
    console.log("validar-jwt | validarJWT"); 
 
    // Leer el Token
    const token = req.header('x-token');

    if ( !token ) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    } 
    try {
         
        const { uid } = jwt.verify( token, process.env.JWT_SECRET );
        req.uid = uid; 

        next();

    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido',
            error
        });
    }
 
} 
export const jwtValido = ( token: string) => {
    console.log("validar-jwt | jwtValido"); 
    let estatus = false;
    let idUsuario = '';

    try {
         
        const { uid } = jwt.verify( token, process.env.JWT_SECRET ); 
        idUsuario = uid;
        estatus = true;

    } catch (error) {
        
    }

    return {
        estatus,
        idUsuario: idUsuario
    }
}
module.exports = {
    validarJWT, 
    jwtValido,
}