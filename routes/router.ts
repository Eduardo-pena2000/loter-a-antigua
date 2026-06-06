
import { Router, Request, Response } from 'express';  
import { crearJugador,
         crearJugadorAdmin,
         loginJugador,
         pruebaConexion,
         getDatosJugadorToken,
         getDatosJugadorURL,
         actualizarDatosJugadorToken,
         actualizarDatosJugadorURL,
         actualizarMonedasJugadorToken,
         actualizaContrasenaJugadorURL,
         borrarJugador,
         renewToken,
         getFBData,
         getGoogleData,
         loginAnonimo,
    } from '../controllers/jugador'; 
import {
        getJugadoresPartida
    } from '../controllers/partida';

import {
        crearTablero,
        crearTableroJugadorAdmin,
        editarTablero,
        editarTableroJugadorAdmin,
        eliminarTablero,
        eliminarTableroJugadorAdmin,
        getTableroJugador
    } from '../controllers/tablero';

import {
        traerJuegosFree,
        traerJuegosVip,
        traerJuegosVipFuturos,
        crearSalaVIP,
        traerSalaVIP,
        traerGanadoresSalaVIP,
        actualizarSalaVIP,
        eliminarSalaVIP,
        traerJugadoresSalaVIP,
        traerJugadoresPendientesSalaVIP,
        agregarJugadorSalaVIP,
        actualizarJugadorSalaVIP,
        datosSalaVIP,
        quitarTableroSalaVIP,
        agregarTableroSalaVIP,
        eliminarJugadorSalaVIP,
    } from '../controllers/salas'

    import { 
        loginAdmin, 
        crearAdmin, 
        renewTokenAdmin, 
        getUsuarios, 
        getJugadores,
        getUsuario, 
    } from '../controllers/admin';  
    
    
    import { 
        crearNotificacion, 
        getNotificaciones,  
    } from '../controllers/push';  
    
    
import { 
    getCodigos,  
    cambiarCodigo,
    generarCodigo,
    eliminaCodigo,
} from '../controllers/codigos';  

import {  
    sendMail,
    restoreMail,
    actualizarPassRestore,
} from '../controllers/mail';  

const { check } = require('express-validator');
const { validarJWT } = require('../middlewares/validar-jwt');
 
const router = Router();

//PRUEBAS CONEXION
router.get('/api/test', 
        ( req: Request, res: Response  ) => {
            pruebaConexion(req,res) ;
        });
router.put('/api/test', [
            validarJWT
        ], ( req: Request, res: Response  ) => {
            pruebaConexion(req,res) ;
        });
// INICIO DE SESION
router.post('/api/login', 
        ( req: Request, res: Response) => { 
            loginJugador(req,res) ;
        });

router.post('/api/login/anonymous', 
        ( req: Request, res: Response) => { 
            loginAnonimo(req,res) ;
        });
router.get('/api/login/renew-client',[
            validarJWT
        ], 
        ( req: Request, res: Response) => { 
            renewToken(req,res) ;
        }); 

router.post('/api/login/fb-data',
        ( req: Request, res: Response) => { 
            getFBData(req,res) ;
        }); 

router.post('/api/login/google-data',
        ( req: Request, res: Response) => { 
            getGoogleData(req,res) ;
        });         
                
router.post('/api/registro',[ 
            check('nombre','El nombre es necesario').not().isEmpty(),
            check('email','El email es necesario').not().isEmpty(),
            check('password','El password es necesario').not().isEmpty(), 
        ], ( req: Request, res: Response) => { 
            crearJugador(req,res) ;
        });
router.post('/api/registro-jugador',[ 
            check('nombre','El nombre es necesario').not().isEmpty(),
            check('email','El email es necesario').not().isEmpty(),
            check('password','El password es necesario').not().isEmpty(), 
            check('tipo','El tipo es necesario').not().isEmpty(), 
        ], ( req: Request, res: Response) => { 
            crearJugadorAdmin(req,res) ;
        });
router.put('/api/jugador-admin/:idJugador', [
            validarJWT, 
            check('nombre','El nombre es necesario').not().isEmpty(),
            check('email','El email es necesario').not().isEmpty(), 
            check('tipo','El tipo es necesario').not().isEmpty(), 
        ], ( req: Request, res: Response) => { 
            actualizarDatosJugadorURL(req,res) ;
        });

        router.put('/api/jugador-admin/:idJugador', [
            validarJWT,
            check('nombre','El nombre es necesario').not().isEmpty(),
            check('email','El email es necesario').not().isEmpty(),
            check('tipo','El tipo es necesario').not().isEmpty(),  
        ], ( req: Request, res: Response) => { 
            pruebaConexion(req,res) ;
        });
router.delete('/api/jugador-admin/:idJugador', [
            validarJWT,
        ], ( req: Request, res: Response) => { 
            borrarJugador(req,res) ;
        });
    
        
router.put('/api/editar', [
            validarJWT,
            check('nombre','El nombre es necesario').not().isEmpty(),
            check('email','El email es necesario').not().isEmpty(),  
        ], ( req: Request, res: Response) => { 
            actualizarDatosJugadorToken(req,res) ;
        });

router.put('/api/jugador-admin/:idJugador', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            actualizarDatosJugadorURL(req,res) ;
        });
router.get('/api/jugador-admin/:idJugador', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            getDatosJugadorURL(req,res) ;
        });
        
router.put('/api/jugador-pass/:idJugador', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            actualizaContrasenaJugadorURL(req,res) ;
        });
//Recuperar cuenta

router.post( '/api/mail/restore-pass', actualizarPassRestore );  
router.post( '/api/mail/restore', restoreMail );  
router.post( '/api/mail', sendMail );  

router.get('/api/jugador', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            getDatosJugadorToken(req,res) ;
        });
router.get('/api/get-monedas', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            actualizarMonedasJugadorToken(req,res) ;
        });

//TABLEROS
router.get('/api/tablero/:idJugador/:idTablero', 
        ( req: Request, res: Response) => { 
            getTableroJugador(req,res) ;
        });
router.post('/api/tablero', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            crearTablero(req,res) ;
        });
router.post('/api/tablero/admin', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            crearTableroJugadorAdmin(req,res) ;
        });
router.put('/api/tablero/:idTablero', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            editarTablero(req,res) ;
        });
router.put('/api/tablero/admin/:idTablero', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            editarTableroJugadorAdmin(req,res) ;
        });
router.delete('/api/tablero/:idTablero', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            eliminarTablero(req,res) ;
        });
router.delete('/api/tablero/:idJugador/:idTablero', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            eliminarTableroJugadorAdmin(req,res) ;
        });
//PARTIDAS VIP
router.get('/api/partida-vip/:idPartida/:idJugador', [
    validarJWT, 
], ( req: Request, res: Response) => { 
    datosSalaVIP(req,res) ;
});
router.post('/api/partida-vip/quitar-tablero', [
    validarJWT, 
], ( req: Request, res: Response) => { 
    quitarTableroSalaVIP(req,res) ;
}); 
router.post('/api/partida-vip/agregar-tablero', [
    validarJWT, 
], ( req: Request, res: Response) => { 
    agregarTableroSalaVIP(req,res) ;
});

//TABLEROS
router.get('/api/salas', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerJuegosFree(req,res) ;
        });
router.get('/api/salas-vip', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerJuegosVipFuturos(req,res) ;
        }); 

// PANEL ADMIN 
router.post('/api/usuarios'
, ( req: Request, res: Response) => { 
    crearAdmin(req,res) ;
});        

router.get('/api/get-salas-publicas'
        , ( req: Request, res: Response) => { 
            getUsuario(req,res) ;
        }); 

router.get('/api/usuarios/:idUsuario'
        , ( req: Request, res: Response) => { 
            getUsuario(req,res) ;
        }); 
router.get('/api/usuarios'
        , ( req: Request, res: Response) => { 
            getUsuarios(req,res) ;
        });     
router.get('/api/jugadores'
        , ( req: Request, res: Response) => {
            getJugadores(req,res) ;
        });        
router.post('/api/login-admin', 
        ( req: Request, res: Response) => {
            loginAdmin(req,res) ;
        });
        
router.get('/api/login-admin/renew',   
        ( req: Request, res: Response) => {
            renewTokenAdmin(req, res); 
        });
 
router.post('/api/evento-vip',[
            validarJWT, 
        ],
        ( req: Request, res: Response) => {   
            crearSalaVIP(req, res); 
        });
router.get('/api/admin/juegos-vip',  [
            validarJWT, 
        ],   
        ( req: Request, res: Response) => {   
            traerJuegosVip(req, res); 
        });
router.post('/api/notificaciones',  [
            validarJWT, 
        ],   
        ( req: Request, res: Response) => {   
            crearNotificacion(req, res); 
        });
router.get('/api/notificaciones',  [
            validarJWT, 
        ],   
        ( req: Request, res: Response) => {   
            getNotificaciones(req, res); 
        });
router.get('/api/admin/juegos-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerSalaVIP(req,res) ;
        });
router.get('/api/admin/ganadores-juego-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerGanadoresSalaVIP(req,res) ;
        });
router.put('/api/admin/evento-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            actualizarSalaVIP(req,res) ;
        });
router.delete('/api/admin/evento-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            eliminarSalaVIP(req,res) ;
        });
router.get('/api/admin/jugadores-partida-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerJugadoresSalaVIP(req,res) ;
        });
router.get('/api/admin/jugadores-pendientes-partida-vip/:idSala/:campo', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            traerJugadoresPendientesSalaVIP(req,res) ;
        });
        
router.get('/api/admin/jugadores-sala/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            getJugadoresPartida(req,res) ;
        });
router.post('/api/admin/jugadores-partida-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            agregarJugadorSalaVIP(req,res) ;
        });
router.put('/api/admin/jugadores-partida-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            actualizarJugadorSalaVIP(req,res) ;
        });
router.post('/api/admin/eliminar-jugadores-partida-vip/:idSala', [
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            eliminarJugadorSalaVIP(req,res) ;
        });
// CODIGOS        

router.post('/api/admin/codigo'
        , ( req: Request, res: Response) => { 
            generarCodigo(req,res) ;
        });     
        
router.get('/api/admin/codigos'
        , ( req: Request, res: Response) => { 
            getCodigos(req,res) ;
        });   

router.delete('/api/admin/codigos/:id'
        , ( req: Request, res: Response) => { 
            eliminaCodigo(req,res) ;
        });           
router.post('/api/cambia-codigo',[
            validarJWT, 
        ], ( req: Request, res: Response) => { 
            cambiarCodigo(req,res) ;
        });        

 
        
export default router;