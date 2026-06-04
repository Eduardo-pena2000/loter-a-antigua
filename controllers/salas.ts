import { Request, Response, NextFunction } from "express";
import { customAlphabet } from 'nanoid'
import Partida from "../classes/partida";

const { response } = require('express');
const PartidaVip = require('../models/partidavip.model'); 
const Jugador = require('../models/jugador.model'); 

export const traerJuegosFree = async(req: any, res = response) => {
    console.log('salas.ts - traerJuegosFree');
    res.json({
        ok: true,
        mensaje: 'Todo esta bien!!',
        recibido: req.body
    });
} 
export const traerJuegosVip = async(req: any, res = response) => {  
    console.log('salas.ts - traerJuegosVip');
    try{

        const partidas = await PartidaVip.find({}).sort({fecha: 'desc'});

        res.json({
            ok: true,
            partidas
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 
export const traerJuegosVipFuturos = async(req: any, res = response) => { 
    console.log('salas.ts - traerJuegosVipFuturos');
    try{

        let idJugador =  req.uid; //Viene del token jwt

        var cutoff = new Date();
        //cutoff.setDate(cutoff.getDate()-1);
        cutoff.setHours(cutoff.getHours()-4);

        const partidas = await PartidaVip.find({ fecha: { $gt: cutoff } });
 
        res.json({
            ok: true,
            partidas
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 
export const traerSalaVIP = async(req: any, res = response) => { 
    console.log('salas.ts - traerSalaVIP');
    try{
 
        const idSala = req.params.idSala;
        const partida = await PartidaVip.findById(idSala).populate('inscritos','nombre email telefono _id');

        res.json({
            ok: true,
            partida
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 

export const traerGanadoresSalaVIP = async(req: any, res = response) => { 
    console.log('salas.ts - traerGanadoresSalaVIP');
    try{
 
        const idSala = req.params.idSala;
        const partida = await PartidaVip.findById(idSala).populate('inscritos','nombre email telefono _id').populate('ganadores.idJugador','nombre email telefono _id');

        res.json({
            ok: true,
            partida
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 

export const traerJugadoresPendientesSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - traerJugadoresPendientesSalaVIP');
    try{
 
        const idSala = req.params.idSala;
        const campo = req.params.campo; 
        
        const partida = await PartidaVip.find({ _id:idSala, nombre: campo }).populate('inscritos.idJugador','nombre email telefono tipo _id');
        //const partida = await PartidaVip.findById(idSala).populate('inscritos.idJugador','nombre email telefono tipo _id');
 
        res.json({
            ok: true,
            partida
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 

export const traerJugadoresSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - traerJugadoresSalaVIP');
    try{
 
        const idSala = req.params.idSala;
        
        const partida = await PartidaVip.findById(idSala).populate('inscritos.idJugador','nombre email telefono tipo _id');
        const jugadoresVIP = await Jugador.find({ tipo: 'VIP' });

        res.json({
            ok: true,
            partida,
            jugadoresVIP
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 
export const agregarJugadorSalaVIP = async(req: any, res = response) => { 
    console.log('salas.ts - agregarJugadorSalaVIP');
    try{
 
        const idPartida = req.params.idSala;
        const partidaVIP = await PartidaVip.findById( idPartida );
        //const { nombre,  fecha, costo } = req.body; 
 
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id'+ idPartida
            });
        } 
        const { correo, tablerosJugador } = req.body; 

        const jugador = await Jugador.findOne({ email: correo });

        if(!jugador ){ 
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        }

        let jugadorLista = partidaVIP.inscritos.filter( (jug: any) => {
            return jug.idJugador == jugador._id
        })

        if( jugadorLista.length > 0 ){
            return res.status(404).json({
                ok: false,
                msg: 'El jugador ya está registrado en la partida'
            });   
        }

        partidaVIP.inscritos.push({idJugador: jugador._id, tableros: tablerosJugador }); 
        
        const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ).populate('inscritos.idJugador','nombre email tipo telefono _id'); 

        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaActualizada
        });  

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 


export const actualizarJugadorSalaVIP = async(req: any, res = response) => { 
    console.log('salas.ts - actualizarJugadorSalaVIP');
    try{
 
        const idPartida = req.params.idSala;
        const partidaVIP = await PartidaVip.findById( idPartida );
        //const { nombre,  fecha, costo } = req.body; 
 
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id'+ idPartida
            });
        } 
        const { correo, tablerosJugador } = req.body; 

        const jugador = await Jugador.findOne({ email: correo });

        if(!jugador ){ 
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        } 

        for(let i = 0; i < partidaVIP.inscritos.length ; i++ ){ 
            if( partidaVIP.inscritos[i].idJugador.equals(jugador._id) ){ 
                partidaVIP.inscritos[i].tableros = tablerosJugador;
            }
        }  

        const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ).populate('inscritos.idJugador','nombre email tipo telefono _id'); 

        res.json({
            ok: true,
            mensaje: 'Actualizado correctamente',
            partida: partidaActualizada
        });  

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 


export const eliminarJugadorSalaVIP = async(req: any, res = response) => { 
    console.log('salas.ts - eliminarJugadorSalaVIP');
    try{
 
        const idPartida = req.params.idSala;
        const partidaVIP = await PartidaVip.findById( idPartida );
        //const { nombre,  fecha, costo } = req.body; 
 
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id'+ idPartida
            });
        } 
        const { correo } = req.body; 

        const jugador = await Jugador.findOne({ email: correo });

        if(!jugador ){ 
            return res.status(404).json({
                ok: false,
                msg: 'El jugador no existe: ' + correo
            });
        } 

        console.log('A', partidaVIP.inscritos );
        partidaVIP.inscritos = partidaVIP.inscritos.filter( ( jugadorPartida: any ) => { 
            return !jugadorPartida.idJugador.equals(jugador._id);
        }); 
        console.log('D', partidaVIP.inscritos );

        const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ).populate('inscritos.idJugador','nombre email tipo telefono _id'); 

        res.json({
            ok: true,
            mensaje: 'Actualizado correctamente',
            partida: partidaActualizada
        });  

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 



export const crearSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - crearSalaVIP');

    let idPartida = '';
    try{
        //const { nombre,  fecha, costo } = req.body; 

        //PartidaVip
        const partidaVIP = new PartidaVip( req.body.datos ); 
        partidaVIP.tiradas = req.body.tiradas;

        let claseTiradas = new Partida();
        let claveTirada = claseTiradas.getClaveTirada( partidaVIP.tiradas.length );
        console.log( claveTirada );
        partidaVIP.totalTiradas = claveTirada;

        let nanoid = await customAlphabet('1234567890ABCDEFGH', 8);
        idPartida = '' + nanoid(); 
        partidaVIP.idPartida = idPartida;
        const fecha = Date.now();

        await partidaVIP.save();

        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaVIP
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 
export const datosSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - datosSalaVIP');
    try{
        const idJugador = req.params.idJugador;
        const idPartida = req.params.idPartida;

        const partidaVIP = await PartidaVip.findById( idPartida ); 
 
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id '+ idPartida
            });
        } 

        for(let i = 0; i < partidaVIP.inscritos.length ; i++){
            if(idJugador ==  partidaVIP.inscritos[i].idJugador+'' ){ 
                return res.json({
                    ok: true,
                    mensaje: 'Cargado correctamente',
                    datosJugador: partidaVIP.inscritos[i]
                });
            } 
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 

export const actualizarSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - actualizarSalaVIP');
 
    try{
        const idPartida = req.params.idSala;
        const partidaVIP = await PartidaVip.findById( idPartida );
        //const { nombre,  fecha, costo } = req.body; 
 
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id'+ idPartida
            });
        } 
        const tiradas  = req.body.tiradas;  
        const { nombre,  fecha, costo, tipoPartida, tiempoTirada, totalTiradas, porcentaje } = req.body.datos; 


        partidaVIP.nombre = nombre;
        partidaVIP.fecha = fecha;
        partidaVIP.costo = costo;
        partidaVIP.tipoPartida = tipoPartida;
        partidaVIP.tiempoTirada = tiempoTirada;
        partidaVIP.totalTiradas = totalTiradas;
        partidaVIP.porcentaje = porcentaje;
        partidaVIP.tiradas = tiradas;
        
        let claseTiradas = new Partida();
        let claveTirada = claseTiradas.getClaveTirada( partidaVIP.tiradas.length );
        console.log( claveTirada );
        partidaVIP.totalTiradas = claveTirada;
        
        const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ); 

        res.json({
            ok: true,
            mensaje: 'Guardado correctamente',
            partida: partidaActualizada
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 

export const eliminarSalaVIP = async(req: any, res = response) => {
    console.log('salas.ts - eliminarSalaVIP');
    try{
        
        const idPartida = req.params.idSala;
        const partidaActualizada = await PartidaVip.findByIdAndDelete( idPartida  ); 

        return res.json({
            ok: true,
            mensaje: 'Eliminado correctamente'
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 

export const agregarTableroSalaVIP = async(req: any, res = response) => {
    try{
        const { idPartida, idTablero, idUsuario } = req.body;
        const partidaVIP = await PartidaVip.findById( idPartida );
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id '+ idPartida
            });
        } 
        for(let i = 0; i < partidaVIP.inscritos.length ; i++){
            if(idUsuario ==  partidaVIP.inscritos[i].idJugador+'' ){  
                partidaVIP.inscritos[i].tablerosRegistrados.push(idTablero);
 
                const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ); 
                return res.json({
                    ok: true,
                    mensaje: 'Actualizado correctamente',
                    datosJugador: partidaActualizada.inscritos[i]
                });
            } 
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });
 
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 
export const quitarTableroSalaVIP = async(req: any, res = response) => {
    try{
        const { idPartida, idTablero, idUsuario } = req.body;
        const partidaVIP = await PartidaVip.findById( idPartida );
        if ( !partidaVIP ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un partida por ese id '+ idPartida
            });
        } 
        for(let i = 0; i < partidaVIP.inscritos.length ; i++){
            if(idUsuario ==  partidaVIP.inscritos[i].idJugador+'' ){  
                partidaVIP.inscritos[i].tablerosRegistrados.push(idTablero);
                partidaVIP.inscritos[i].tablerosRegistrados = partidaVIP.inscritos[i].tablerosRegistrados.filter( (tablero: string) => {
                    return tablero != idTablero
                });
                const partidaActualizada = await PartidaVip.findByIdAndUpdate( idPartida, partidaVIP, { new: true } ); 
                return res.json({
                    ok: true,
                    mensaje: 'Retirado correctamente',
                    datosJugador: partidaActualizada.inscritos[i]
                });
            } 
        }
        return res.status(404).json({
            ok: false,
            msg: 'No hay datos del jugador'
        });
 
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }
} 

module.exports = {
    traerJuegosFree,
    traerJuegosVip,
    traerJuegosVipFuturos,
    traerJugadoresSalaVIP,
    crearSalaVIP,
    traerSalaVIP,
    traerGanadoresSalaVIP,
    actualizarSalaVIP,
    eliminarSalaVIP,
    agregarJugadorSalaVIP,
    actualizarJugadorSalaVIP,
    datosSalaVIP,
    eliminarJugadorSalaVIP, 
    agregarTableroSalaVIP,
    quitarTableroSalaVIP,
}