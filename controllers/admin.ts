import Server from '../classes/server';
import { Request, Response, NextFunction } from "express";

const { response } = require('express');

const { generarJWT, validarJWTAdmin } = require('../helpers/jwt'); 
const { jwt }   = require('jsonwebtoken'); 
const bcrypt    = require('bcryptjs');
var jwtDecode   = require('jwt-decode');

const Jugador   = require('../models/jugador.model'); 
const Admin     = require('../models/admin.model'); 


export const getUsuarios = async(req: any, res = response) => {
    console.log('admin.ts - getUsuarios '); 

    const usuarios = await Admin.find({}, 'nombre email uid');

    res.json({
        ok: true,
        usuarios
    });
 
}
 
export const getUsuario = async(req: any, res = response) => {
    console.log('admin.ts - getUsuarios '); 

    const usuarios = await Admin.find({}, 'nombre email uid');

    res.json({
        ok: true,
        usuarios
    });

}


export const getJugadores = async(req: any, res = response) => {
    console.log('admin.ts - getJugadores ');
    const desde = Number(req.query.desde) || 0;

    const jugadores = await Jugador.find({}, 'nombre email telefono monedas tipo ');

    res.json({
        ok: true,
        jugadores
    });

}

export const actualizarUsuario = async (req: any, res = response) => {

    // TODO: Validar token y comprobar si es el usuario correcto

    const uid = req.params.id;


    try {

        const usuarioDB = await Admin.findById( uid );

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }

        // Actualizaciones
        const { password, google, email, ...campos } = req.body;

        if ( usuarioDB.email !== email ) {

            const existeEmail = await Admin.findOne({ email });
            if ( existeEmail ) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Ya existe un usuario con ese email'
                });
            }
        }
        
        if ( !usuarioDB.google ){
            campos.email = email;
        } else if ( usuarioDB.email !== email ) {
            return res.status(400).json({
                ok: false,
                msg: 'Usuario de google no pueden cambiar su correo'
            });
        }

        const usuarioActualizado = await Admin.findByIdAndUpdate( uid, campos, { new: true } );

        res.json({
            ok: true,
            usuario: usuarioActualizado
        });

        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado'
        })
    }

}

export const borrarUsuario = async(req: any, res = response ) => {

    const uid = req.params.id;

    try {

        const usuarioDB = await Admin.findById( uid );

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }

        await Admin.findByIdAndDelete( uid );

        
        res.json({
            ok: true,
            msg: 'Usuario eliminado'
        });

    } catch (error) {
        
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }

}

export const loginAdmin = async( req: any, res = response ) => {
  
    const { email,  password } = req.body; 

    try { 
        // Verificar email
        const usuarioDB = await Admin.findOne({ email });

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'Email no encontrado'
            });
        } 

        // Verificar contraseña    
        const validPassword: boolean = Boolean ( bcrypt.compareSync( String(password), String(usuarioDB.password) ) );
        if ( !validPassword ) {
            return res.status(400).json({
                ok: false,
                msg: 'Contraseña no válida'
            });
        }

        // Generar el TOKEN - JWT
        const token = await generarJWT( usuarioDB.id );
 
        res.json({
            ok: true,
            token, 
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }


}

export const validarTokenAlumno = async(req: any, res = response) => {

    return res.status(200).json({
        ok: true,
        msg: 'Pasa por pruebas'
    });

    const tokena:any = req.headers['x-token'];  //
 
    if ( !tokena ) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    }

    let uid = req.uid;
 
    try {    
        validarJWTAdmin( tokena ).then( 
            (token: any) => { 
                let decoded = jwtDecode(token); 
                return decoded;
            }).then(async(token_d: any) => { 
                
                const token = await generarJWT( token_d.uid );

                // Obtener el usuario por UID
                const usuario = await Admin.findById( token_d.uid );
            
            
                res.json({
                    ok: true,
                    token,
                    usuario,
                    //menu: getMenuFrontEnd( usuario.role )
                });
            })
            .catch( (err: any) => {
                return res.status(401).json({
                    ok: false,
                    msg: 'Token no válido.',
                    err
                });
            }); 
    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido.',
            error
        });
    } 
}

export const renewTokenAdmin = async(req: any, res = response) => {

    const tokena:any = req.headers['x-token'];  //
 
    if ( !tokena ) {
        return res.status(401).json({
            ok: false,
            msg: 'No hay token en la petición'
        });
    }

    let uid = req.uid;
 
    try {    
        validarJWTAdmin( tokena ).then( 
            (token: any) => { 
                let decoded = jwtDecode(token); 
                return decoded;
            }).then(async(token_d: any) => { 
                
                const token = await generarJWT( token_d.uid );

                // Obtener el usuario por UID
                const usuario = await Admin.findById( token_d.uid );
                
                res.json({
                    ok: true,
                    token,
                    usuario,
                    //menu: getMenuFrontEnd( usuario.role )
                });
            })
            .catch( (err: any) => {
                return res.status(401).json({
                    ok: false,
                    msg: 'Token no válido.',
                    err
                });
            }); 
    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no válido.',
            error
        });
    } 
}

export const crearAdmin = async(req: any, res = response) => {
 
    const { email, password } = req.body;

    try {

        const existeEmail = await Admin.findOne({ email });

        if ( existeEmail ) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }

        const admin = new Admin( req.body );
    
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        admin.password = bcrypt.hashSync( password, salt );
    
    
        // Guardar usuario
        await admin.save();

        // Generar el TOKEN - JWT
        const token = await generarJWT( admin.id );


        res.json({
            ok: true,
            usuario: admin,
            token
        });


    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }


}

export const validarJWTb = (req: any, res: Response, next: NextFunction) => {

    console.log("Validar JWT");
    // Leer el Token
    const token:any = req.headers('x-token');  //

    console.log(token);

    next();
 
}

module.exports = {
    getUsuarios, 
    getUsuario,
    actualizarUsuario,
    borrarUsuario,
    loginAdmin,
    renewTokenAdmin,
    crearAdmin,
    validarTokenAlumno,
    getJugadores,
}