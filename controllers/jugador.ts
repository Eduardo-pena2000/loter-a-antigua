import Server from '../classes/server';
import { Request, Response, NextFunction } from "express";

const { response } = require('express');
const bcrypt = require('bcryptjs');
const axios = require('axios');

const { generarJWT, validarJWTAdmin } = require('../helpers/jwt'); 

//Jugadores
const Jugador = require('../models/jugador.model'); 

export const pruebaConexion = async(req: any, res = response) => {
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
}

export const crearJugador = async(req: any, res = response) => { 
    console.log('Jugador | crearJugador');
    try { 
        //Validamos existencia
        const { email, password } = req.body;
        const existeEmail = await Jugador.findOne({ email });

        if ( existeEmail ) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }
 
        const jugador = new Jugador( req.body );  
        jugador.tipo = 'USER'; // VIP es opcion

        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugador.password = bcrypt.hashSync( password, salt );
 
        // Guardar usuario
        await jugador.save();

        // Generar el TOKEN - JWT
        const token = await generarJWT( jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );

        res.json({
            ok: true,
            jugador,
            token
        }); 

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el usuario'
        });

    } 
}

export const crearJugadorAdmin = async(req: any, res = response) => { 
    console.log('Jugador | crearJugadorAdmin');
    try { 
        //Validamos existencia
        const { email, password } = req.body;
        const existeEmail = await Jugador.findOne({ email });

        if ( existeEmail ) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo ya está registrado'
            });
        }
 
        const jugador = new Jugador( req.body );   

        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugador.password = bcrypt.hashSync( password, salt );
 
        // Guardar usuario
        await jugador.save();

        // Generar el TOKEN - JWT
        const token = await generarJWT( jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );

        res.json({
            ok: true,
            jugador,
            token
        }); 

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el usuario'
        });

    } 
}

export const loginJugador = async( req: any, res = response ) => {
  
    console.log('Jugador | loginJugador'); 
    const { email,  password } = req.body; 

    try { 
        // Verificar email
        const jugadorDB = await Jugador.findOne({ email });

        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 

        // Verificar contraseña    
        const validPassword: boolean = Boolean ( bcrypt.compareSync( String(password), String(jugadorDB.password) ) );
        if ( !validPassword ) {
            return res.status(400).json({
                ok: false,
                msg: 'Contraseña no válida'
            });
        }

        // Generar el TOKEN - JWT
        const token = await generarJWT( jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas  ); 
        //console.log('jugadorDB', jugadorDB);

        console.log("Contraseña ok");
        return res.json({
            ok: true,
            token, 
            tableros: jugadorDB.tableros, 
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }


}

export const getDatosJugadorToken = async( req: any, res = response ) => {
    console.log('Jugador | getDatosJugadorToken');
    try { 
        const uid =  req.uid; //Este valor viene del JWT
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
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

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}


export const getDatosJugadorURL = async( req: any, res = response ) => {
    console.log('Jugador | getDatosJugadorURL');
    try { 
        const uid =  req.params.idJugador; //Este valor viene del JWT
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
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

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}

export const actualizarDatosJugadorURL = async( req: any, res = response ) => {
    console.log('Jugador | actualizarDatosJugadorURL');
    try { 
        const uid = req.params.idJugador;
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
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
        
        const jugadorDBActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );
         
        res.json({
            ok: true, 
            jugador: jugadorDBActualizado, 
            msg: 'Actualizado correctamente'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}

export const actualizaContrasenaJugadorURL = async( req: any, res = response ) => {
    console.log('Jugador | actualizaContrasenaJugadorURL');
    try { 
        const uid = req.params.idJugador;
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }  
        const { password, password2 } = req.body;

        if(password != password2){
            return res.status(400).json({
                ok: false,
                msg: 'Error en pass'
            });
        }

        
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugadorDB.password = bcrypt.hashSync( password, salt ); 
        
        const jugadorDBActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );
         
        res.json({
            ok: true, 
            jugador: jugadorDBActualizado, 
            msg: 'Actualizado correctamente'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}
export const actualizarDatosJugadorToken = async( req: any, res = response ) => {
    console.log('Jugador | actualizarDatosJugadorToken');
    try { 
        const uid =  req.uid; //Este valor viene del JWT
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }  
        const { email, nombre, telefono } = req.body;

        jugadorDB.email = email;
        jugadorDB.nombre = nombre;
        jugadorDB.telefono = telefono;
        
        const jugadorDBActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );
        const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 

        res.json({
            ok: true, 
            jugador: jugadorDBActualizado,
            token: token,
            msg: 'Actualizado correctamente'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}

export const actualizarMonedasJugadorToken = async( req: any, res = response ) => {
    console.log('Jugador | actualizarMonedasJugadorToken');
    try { 
        const uid =  req.uid; //Este valor viene del JWT
        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        }  
        
        jugadorDB.monedas = jugadorDB.monedas + 200;
        
        const jugadorDBActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } ); 
        const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 

        res.json({
            ok: true, 
            jugador: jugadorDBActualizado,
            token: token,
            msg: 'Actualizado correctamente'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}

export const renewToken = async( req: any, res = response ) => {
    console.log("Auth | renewToken"); 
    const uid = req.uid;
 
    // Obtener el usuario por UID 
    const jugadorDB = await Jugador.findById( uid );
    const token = await generarJWT( jugadorDB._id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas  ); 
 
    res.json({
        ok: true,
        token, 
    });

}


export const borrarJugador = async(req: any, res = response ) => {

    const uid = req.params.idJugador; //id Jugador viene de url

    try { 
        const usuarioDB = await Jugador.findById( uid );

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario por ese id'
            });
        }

        await Jugador.findByIdAndDelete( uid );
 
        res.json({
            ok: true,
            msg: 'Jugador eliminado'
        });

    } catch (error) {
        
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }

}

export const getFBData = async( req: any, res = response ) => {
    console.log("Auth | getFBData");  
    const { token, userID } = req.body;
  
    axios.get(`https://graph.facebook.com/${ userID }?fields=id,name,picture.width(720),birthday,email&access_token=${ token }`).then(async (resp: any) => { 
         
        let nombre = resp.data.name;
        let email = resp.data.email.toLowerCase();
    // Obtener el usuario por UID 
        const jugadorDB = await Jugador.findOne( { email } );
        
        if ( jugadorDB ) {  
            const tokenLoteria = await generarJWT( jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas  ); 
            return res.json({
                ok: true,
                token: tokenLoteria, 
            });
        } else{ 
            const jugador = new Jugador({nombre: nombre, email: email});
            jugador.nombre =     nombre;
            jugador.email  =     email;
            jugador.telefono = '';
            // Encriptar contraseña
            const salt = bcrypt.genSaltSync();
            jugador.password = bcrypt.hashSync( 'creeMiCuentaConFB_123', salt );
     
            // Guardar usuario
            await jugador.save(); 
            const tokenLoteria = await generarJWT( jugador.id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );
            return res.json({
                ok: true,
                token: tokenLoteria, 
                fb: res.data
            });
        }
        

    })
    .catch( (err: any) => {
      console.log('Error: ', err.message);
      
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador',
            err: err
        });
    });  
}

export const getGoogleData = async( req: any, res = response ) => {
    console.log("Auth | getGoogleData");  
    const { userID, token, nombre, correo } = req.body;
    try{
        let email = correo.toLowerCase();
        const jugadorDB = await Jugador.findOne( { email } );
        
        if ( jugadorDB ) {  
            const tokenLoteria = await generarJWT( jugadorDB.id, jugadorDB.tipo, jugadorDB.email, jugadorDB.nombre, jugadorDB.monedas  ); 
            return res.json({
                ok: true,
                token: tokenLoteria, 
            });
        } else{ 
            
            const jugador = new Jugador({nombre: nombre, email: email});
            jugador.nombre =     nombre;
            jugador.email  =     email;
            jugador.telefono = '';

            // Encriptar contraseña
            const salt = bcrypt.genSaltSync();
            jugador.password = bcrypt.hashSync( 'creeMiCuentaConGoogle_123', salt );
     
            // Guardar usuario
            await jugador.save(); 
            const tokenLoteria = await generarJWT( jugador.id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );
            return res.json({
                ok: true,
                token: tokenLoteria, 
                fb: res.data
            });
        }
    }catch(err){
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador',
            err: err
        });
    } 
}

export const loginAnonimo = async(req: any, res = response) => { 
    console.log('Jugador | loginAnonimo');
    try { 
        const uniqueId = Math.random().toString(36).substring(2, 10);
        const nombre = 'Invitado_' + uniqueId;
        const email = `invitado_${uniqueId}@loteria.com`;
        
        const jugador = new Jugador({ nombre, email, telefono: '' });  
        jugador.tipo = 'USER';
        
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugador.password = bcrypt.hashSync( 'anonimo_123', salt );
 
        await jugador.save();
        const token = await generarJWT( jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );

        res.json({
            ok: true,
            jugador,
            token,
            tableros: jugador.tableros
        }); 
    } catch (error) {
        console.log(error);
        res.status(500).json({ ok: false, msg: 'Error en login anonimo' });
    } 
}

module.exports = {
    crearJugador,
    crearJugadorAdmin,
    loginJugador,
    pruebaConexion,
    getDatosJugadorToken,
    getDatosJugadorURL,
    actualizarDatosJugadorToken,
    actualizarDatosJugadorURL,
    borrarJugador,
    actualizarMonedasJugadorToken,
    actualizaContrasenaJugadorURL,
    renewToken,
    getFBData,
    getGoogleData,
    loginAnonimo,
}