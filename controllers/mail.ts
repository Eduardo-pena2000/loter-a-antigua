

const { response } = require('express');
var nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');

import { customAlphabet } from 'nanoid'
const Recuperacion = require('../models/recuperacion.model');  
const Jugador = require('../models/jugador.model');  

// email sender function
export const sendMail = async(req: any, res = response) => {
// Definimos el transporter
    console.log('Mail - sendMail');
    console.log( 'Mail',process.env.MAIL, 'Pass' ,process.env.MAIL_PASS);
    try{ 
        const { correo } = req.body;

        const jugadorDB = await Jugador.findOne({ email: correo });
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'No tenemos registrado ese correo'
            });
        }
 
        var transporter = nodemailer.createTransport(   
                {
                    pool: true,
                    host: process.env.MAIL_SERVIDOR,
                    port: process.env.MAIL_PUERTO,
                    secure: false, // upgrade later with STARTTLS
                    auth: {
                      user: process.env.MAIL,
                      pass: process.env.MAIL_PASS
                    },
                    tls: {
                        rejectUnauthorized: false
                    }
                }
        );
        // Definimos el email

        
        let nanoid = await customAlphabet('1234567890ABCDEFGH', 6);
        let codigo  = '' + nanoid();

        var mailOptions = {
            from: '"' + process.env.MAIL_NAME + '" <' + process.env.MAIL + '>',
            to: correo || '', 
            subject: 'Recupera tu contraseña',
            text: 'El código que debes introducir en tu aplicación, para actualizar tu contraseña, es:  ' + codigo+ ' \nÚnicamente será válido 24 horas.',
            html: 'El código que debes introducir en tu aplicación, para actualizar tu contraseña, es:  <b>' + codigo + '</b><br/>Únicamente será válido 24 horas.',
        };

        let recuperacion = new Recuperacion();
        recuperacion.token = codigo;
        recuperacion.correo = correo;
        recuperacion.createdAt = new Date();
        
        var manana = new Date();
        manana.setDate(manana.getDate() + 1);

        recuperacion.expires = manana;

        await recuperacion.save(); 
        await Recuperacion.deleteMany({ expires: { $lt: new Date()} });

        // Enviamos el email
        transporter.sendMail(mailOptions, function(error: any, info: any){
            if (error){
                console.log(error); 
                res.status(500).json({
                    ok: false,
                    msg: error.message
                }) 
            } else {
                console.log("Email sent");
                res.json({
                    ok: true,
                    msg: 'Correo enviado'
                });
            }
        });
    }catch(error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado'
        })
    }
}
 
export const restoreMail = async(req: any, res = response) => { 
    try{ 
        
        const { correo, token } = req.body;
        console.log('body',req.body);
        let resultado = await Recuperacion.findOne({$and:[
                                                    { correo:correo},
                                                    {  token: token},
                                                    {  expires: 
                                                        { $gt: new Date()} 
                                                    }]});

        console.log(resultado);         

        if ( !resultado ) { 
            return res.status(404).json({
                ok: true,
                msg: 'No coincide la información',
            });
        }
        
        console.log('Coinciden', correo, token);
        res.json({
            ok: true,
            msg: 'Avanza'
        });

    }catch(error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado'
        })
    }
}


export const actualizarPassRestore = async(req: any, res = response) => { 
    try{ 
        
        const { correo, token, password } = req.body;
        let resultado = await Recuperacion.findOne({$and:[
                                                    { correo:correo},
                                                    {  token: token},
                                                    {  expires: 
                                                        { $gt: new Date()} 
                                                    }]});
 

        if ( !resultado ) { 
            return res.status(404).json({
                ok: true,
                msg: 'No coincide la información',
            });
        }
        
        
        const jugadorDB = await Jugador.findOne({ email: correo });
        
        if ( !jugadorDB ) {
            return res.status(400).json({
                ok: false,
                msg: 'El correo no existe'
            });
        }

        
        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        jugadorDB.password = bcrypt.hashSync( password, salt );
        
        const jugadorDBActualizado = await Jugador.findByIdAndUpdate( jugadorDB._id, jugadorDB, { new: true } );
        
        res.json({
            ok: true,
            msg: 'Avanza'
        });

    }catch(error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado'
        })
    }
}



module.exports = {
    sendMail, 
    restoreMail,
    actualizarPassRestore,
}