import { Request, Response, NextFunction } from "express";
const { response } = require('express');
const { generarJWT, validarJWTAdmin } = require('../helpers/jwt'); 

const Jugador = require('../models/jugador.model');  

export const pruebaTablero = async(req: any, res = response) => {
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
}

export const crearTablero = async(req: any, res = response) => { 
    console.log('Tableros | crearTablero');
    try { 

        const uid =  req.uid; //Este valor viene del JWT

        const jugadorDB = await Jugador.findById( uid ); 
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
 
        const { cartas } = req.body; 
 
        jugadorDB.tableros.push({cartas});  
        jugadorDB.tableros[ jugadorDB.tableros.length-1]._id

        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );
  
        res.json({
            ok: true,
            tablero: jugadorActualizado.tableros[ jugadorActualizado.tableros.length-1]
        }); 

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const crearTableroJugadorAdmin = async(req: any, res = response) => { 
    console.log('Tableros | crearTableroJugadorAdmin');
    try { 

        const { cartas, idUsuario } = req.body;
        const uid = idUsuario; //Este valor viene del JWT

        const jugadorDB = await Jugador.findById( uid ); 
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
  
 
        jugadorDB.tableros.push({cartas});  
        jugadorDB.tableros[ jugadorDB.tableros.length-1]._id

        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );
  
        res.json({
            ok: true,
            tablero: jugadorActualizado.tableros[ jugadorActualizado.tableros.length-1]
        }); 

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const editarTablero = async(req: any, res = response) => {
    console.log('Tableros | editarTablero');
    try {
        const uid =  req.uid; //Este valor viene del JWT
        const idTablero_actualizar = req.params.idTablero; 
        const cartas_actualizar = req.body.cartas;

        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        for(let i = 0; i < jugadorDB.tableros.length; i++ ){
            if(jugadorDB.tableros[i]._id == idTablero_actualizar){
                jugadorDB.tableros[i].cartas = cartas_actualizar;
            }
        } 
        
        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );


        res.json({
            ok: true, 
            tableros: jugadorActualizado.tableros, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const editarTableroJugadorAdmin = async(req: any, res = response) => {
    console.log('Tableros | editarTableroJugadorAdmin');
    try {
        const { cartas, idUsuario } = req.body;
        const uid =  idUsuario; //Este valor viene del JWT
        const idTablero_actualizar = req.params.idTablero;  
        const cartas_actualizar = req.body.cartas;

        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        for(let i = 0; i < jugadorDB.tableros.length; i++ ){
            if(jugadorDB.tableros[i]._id == idTablero_actualizar){
                jugadorDB.tableros[i].cartas = cartas_actualizar;
            }
        } 
        
        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );


        res.json({
            ok: true, 
            tableros: jugadorActualizado.tableros, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const getTableroJugador = async(req: any, res = response) => {
    console.log('Tableros | getTableroJugador');
    try {
        const idTablero = req.params.idTablero; 
        const idJugador = req.params.idJugador; 
        const uid =  req.uid; //Este valor viene del JWT

        const jugadorDB = await Jugador.findById( idJugador );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        const tableros = jugadorDB.tableros;

        let tablero = [];

        for(let i = 0; i < jugadorDB.tableros.length; i++ ){
            if(jugadorDB.tableros[i]._id == idTablero){
                tablero = jugadorDB.tableros[i].cartas;
            }
        } 

        res.json({
            ok: true, 
            tablero, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const eliminarTablero = async(req: any, res = response) => {  
    console.log('Tableros | eliminarTablero');
    try {
        const uid =  req.uid; //Este valor viene del JWT
        const idTablero_eliminar = req.params.idTablero; 

        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        jugadorDB.tableros = jugadorDB.tableros.filter( (tabla:any) => tabla._id != idTablero_eliminar );
        
        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );


        res.json({
            ok: true, 
            tableros: jugadorActualizado.tableros, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const eliminarTableroJugadorAdmin = async(req: any, res = response) => {  
    console.log('Tableros | eliminarTableroJugadorAdmin');
    try { 
        const idTablero_eliminar = req.params.idTablero; 
        const uid = req.params.idJugador; 

        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        jugadorDB.tableros = jugadorDB.tableros.filter( (tabla:any) => tabla._id != idTablero_eliminar );
        
        const jugadorActualizado = await Jugador.findByIdAndUpdate( uid, jugadorDB, { new: true } );


        res.json({
            ok: true, 
            tableros: jugadorActualizado.tableros, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

export const getTablerosJugador = async(req: any, res = response) => { 
    console.log('Tableros | getTablerosJugador');
    try {
        const uid =  req.uid; //Este valor viene del JWT

        const jugadorDB = await Jugador.findById( uid );
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'Jugador no encontrado'
            });
        } 
        
        const tableros = jugadorDB.tableros;

        res.json({
            ok: true, 
            tableros, 
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear el tablero'
        });

    } 
}

module.exports = { 
    pruebaTablero,
    crearTablero,
    crearTableroJugadorAdmin,
    editarTablero,
    editarTableroJugadorAdmin,
    eliminarTablero,
    eliminarTableroJugadorAdmin,
    getTablerosJugador,
    getTableroJugador
}