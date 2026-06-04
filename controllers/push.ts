

const { response } = require('express');
const Notificacion = require('../models/notificacion.model'); 

export const getNotificaciones = async(req: any, res = response) => {  
    console.log('Push - getNotificaciones');
    try{

        const notificaciones = await Notificacion.find({}).sort({fecha: 'desc'});

        res.json({
            ok: true,
            notificaciones
        }); 

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado... revisar logs'
        });
    }

} 

export const crearNotificacion = async(req: any, res = response) => { 
    console.log('Push | crearNotificacion');
    try { 
 
        const { mensaje, titulo, envia } = req.body; 
 
        const notificacion = new Notificacion( req.body );
        await notificacion.save();

  
        res.json({
            ok: true,
            notificacion
        }); 

    } catch (error) {

        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear notificacion'
        });

    } 
}
module.exports = {
    getNotificaciones, 
    crearNotificacion, 
}