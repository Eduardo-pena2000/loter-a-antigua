import Server from '../classes/server';
import { Request, Response, NextFunction } from "express";

const { response } = require('express');

const { generarJWT, validarJWTAdmin } = require('../helpers/jwt'); 
const { jwt }   = require('jsonwebtoken'); 
const bcrypt    = require('bcryptjs');
var jwtDecode   = require('jwt-decode');
import { customAlphabet } from 'nanoid'


const Codigo    = require('../models/codigo.model');
const Jugador   = require('../models/jugador.model');  



export const getCodigos = async(req: any, res = response) => {
    console.log('codigos.ts - getCodigos '); 

    const codigos = await Codigo.find({});

    res.json({
        ok: true,
        codigos
    });

}
export const cambiarCodigo = async(req: any, res = response) => {
    console.log('codigos.ts - getCodigo '); 
    try{
        const { codigo } = req.body;
        const uid =  req.uid; //Este valor viene del JWT

        console.log('codigo',codigo);
        console.log('uid',uid);

        const codigoBD = await Codigo.findOne({ codigo: codigo });

        if ( !codigoBD ) {
            return res.json({
                ok: false,
                msg: 'Código no encontrado'
            });
        }
        
        const jugador = await Jugador.findById( uid );
        
        if ( !jugador ) {
            return res.json({
                ok: false,
                msg: 'El jugador no existe'
            });
        }
        
        if(codigoBD.tipo == 'VIP'){
            jugador.tipo = 'VIP';
        } else {
            jugador.monedas = jugador.monedas + codigoBD.monedas
        }

        await jugador.save();
        const token = await generarJWT( jugador._id, jugador.tipo, jugador.email, jugador.nombre, jugador.monedas  );

        await Codigo.findByIdAndDelete( codigoBD._id );

        res.json({
            ok: true, 
            msg: 'Código cambiado correctamente',
            token
        });

    } catch (error) {
        //console.log(error); 
        res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });

    }
}

export const generarCodigo = async(req: any, res = response) => {
    console.log('codigos.ts - generarCodigo '); 
    const { tipo, monedas } = req.body; 

    let codigoNuevo = new Codigo();

    codigoNuevo.codigo = '';
    codigoNuevo.tipo = 'MONEDAS';
    codigoNuevo.monedas = monedas || 200;

    if(tipo == 'VIP'){
        codigoNuevo.tipo = 'VIP';
    }

    
    let idExistente = false;
    do{ 
        idExistente = false;
        let nanoid = await customAlphabet('1234567890ABCDEFGH', 6);
        codigoNuevo.codigo = '' + nanoid();

        const codigosExistentes = await Codigo.findOne({ codigo: codigoNuevo.codigo });

        if(codigosExistentes){
            idExistente = true; 
        } 
    }while(idExistente);
 
    await codigoNuevo.save(); 
  
    res.json({
        ok: true,
        codigo: codigoNuevo
    });

}


export const eliminaCodigo = async(req: any, res = response) => {
    console.log('codigos.ts - eliminaCodigo '); 
    const codigo =  req.params.id;

    const codigos = await Codigo.findById( codigo );

    if ( !codigos ) {
        return res.status( 400 ).json({
            ok: false,
            msg: 'Código no encontrado'
        });
    }

    await Codigo.findByIdAndDelete( codigo );

    res.json({
        ok: true,
        msg: 'Código eliminado encontrado' + codigo
    });

}

module.exports = {
    getCodigos,  
    cambiarCodigo,
    generarCodigo,
    eliminaCodigo,
}