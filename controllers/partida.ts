import Server from '../classes/server';
import { Request, Response, NextFunction } from "express";
import Partida from "../classes/partida";

const { response } = require('express');
const bcrypt = require('bcryptjs');
const axios = require('axios');

const { generarJWT, validarJWTAdmin } = require('../helpers/jwt'); 

//Jugadores
const Jugador = require('../models/jugador.model');  
const PartidaVip = require('../models/partidavip.model'); 

export const getJugadoresPartida = async(req: any, res = response) => { 
    console.log('partida.ts - getJugadoresPartida');
    try{
        
        const uid =  req.uid; //Este valor viene del JWT
        const idSala = req.params.idSala; 
    
        const partida = await PartidaVip.findById(idSala).populate(' inscritos.idJugador ','_id nombre email tableros') ;
        if ( !partida ) {
            return res.status(400).json({
                ok: false,
                msg: 'No existe la partida ' + idSala
            });
        } 
 
        return res.json({
            ok: true, 
            inscritos: partida.inscritos
        });

    } catch (error) { 
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error al traer los jugadores '
        });

    } 

} 
module.exports = {
    getJugadoresPartida
}