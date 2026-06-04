"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jugador_1 = require("../controllers/jugador");
const partida_1 = require("../controllers/partida");
const tablero_1 = require("../controllers/tablero");
const salas_1 = require("../controllers/salas");
const admin_1 = require("../controllers/admin");
const push_1 = require("../controllers/push");
const codigos_1 = require("../controllers/codigos");
const mail_1 = require("../controllers/mail");
const { check } = require('express-validator');
const { validarJWT } = require('../middlewares/validar-jwt');
const router = (0, express_1.Router)();
//PRUEBAS CONEXION
router.get('/api/test', (req, res) => {
    (0, jugador_1.pruebaConexion)(req, res);
});
router.put('/api/test', [
    validarJWT
], (req, res) => {
    (0, jugador_1.pruebaConexion)(req, res);
});
// INICIO DE SESION
router.post('/api/login', (req, res) => {
    (0, jugador_1.loginJugador)(req, res);
});
router.get('/api/login/renew-client', [
    validarJWT
], (req, res) => {
    (0, jugador_1.renewToken)(req, res);
});
router.post('/api/login/fb-data', (req, res) => {
    (0, jugador_1.getFBData)(req, res);
});
router.post('/api/login/google-data', (req, res) => {
    (0, jugador_1.getGoogleData)(req, res);
});
router.post('/api/registro', [
    check('nombre', 'El nombre es necesario').not().isEmpty(),
    check('email', 'El email es necesario').not().isEmpty(),
    check('password', 'El password es necesario').not().isEmpty(),
], (req, res) => {
    (0, jugador_1.crearJugador)(req, res);
});
router.post('/api/registro-jugador', [
    check('nombre', 'El nombre es necesario').not().isEmpty(),
    check('email', 'El email es necesario').not().isEmpty(),
    check('password', 'El password es necesario').not().isEmpty(),
    check('tipo', 'El tipo es necesario').not().isEmpty(),
], (req, res) => {
    (0, jugador_1.crearJugadorAdmin)(req, res);
});
router.put('/api/jugador-admin/:idJugador', [
    validarJWT,
    check('nombre', 'El nombre es necesario').not().isEmpty(),
    check('email', 'El email es necesario').not().isEmpty(),
    check('tipo', 'El tipo es necesario').not().isEmpty(),
], (req, res) => {
    (0, jugador_1.actualizarDatosJugadorURL)(req, res);
});
router.put('/api/jugador-admin/:idJugador', [
    validarJWT,
    check('nombre', 'El nombre es necesario').not().isEmpty(),
    check('email', 'El email es necesario').not().isEmpty(),
    check('tipo', 'El tipo es necesario').not().isEmpty(),
], (req, res) => {
    (0, jugador_1.pruebaConexion)(req, res);
});
router.delete('/api/jugador-admin/:idJugador', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.borrarJugador)(req, res);
});
router.put('/api/editar', [
    validarJWT,
    check('nombre', 'El nombre es necesario').not().isEmpty(),
    check('email', 'El email es necesario').not().isEmpty(),
], (req, res) => {
    (0, jugador_1.actualizarDatosJugadorToken)(req, res);
});
router.put('/api/jugador-admin/:idJugador', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.actualizarDatosJugadorURL)(req, res);
});
router.get('/api/jugador-admin/:idJugador', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.getDatosJugadorURL)(req, res);
});
router.put('/api/jugador-pass/:idJugador', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.actualizaContrasenaJugadorURL)(req, res);
});
//Recuperar cuenta
router.post('/api/mail/restore-pass', mail_1.actualizarPassRestore);
router.post('/api/mail/restore', mail_1.restoreMail);
router.post('/api/mail', mail_1.sendMail);
router.get('/api/jugador', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.getDatosJugadorToken)(req, res);
});
router.get('/api/get-monedas', [
    validarJWT,
], (req, res) => {
    (0, jugador_1.actualizarMonedasJugadorToken)(req, res);
});
//TABLEROS
router.get('/api/tablero/:idJugador/:idTablero', (req, res) => {
    (0, tablero_1.getTableroJugador)(req, res);
});
router.post('/api/tablero', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.crearTablero)(req, res);
});
router.post('/api/tablero/admin', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.crearTableroJugadorAdmin)(req, res);
});
router.put('/api/tablero/:idTablero', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.editarTablero)(req, res);
});
router.put('/api/tablero/admin/:idTablero', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.editarTableroJugadorAdmin)(req, res);
});
router.delete('/api/tablero/:idTablero', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.eliminarTablero)(req, res);
});
router.delete('/api/tablero/:idJugador/:idTablero', [
    validarJWT,
], (req, res) => {
    (0, tablero_1.eliminarTableroJugadorAdmin)(req, res);
});
//PARTIDAS VIP
router.get('/api/partida-vip/:idPartida/:idJugador', [
    validarJWT,
], (req, res) => {
    (0, salas_1.datosSalaVIP)(req, res);
});
router.post('/api/partida-vip/quitar-tablero', [
    validarJWT,
], (req, res) => {
    (0, salas_1.quitarTableroSalaVIP)(req, res);
});
router.post('/api/partida-vip/agregar-tablero', [
    validarJWT,
], (req, res) => {
    (0, salas_1.agregarTableroSalaVIP)(req, res);
});
//TABLEROS
router.get('/api/salas', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerJuegosFree)(req, res);
});
router.get('/api/salas-vip', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerJuegosVipFuturos)(req, res);
});
// PANEL ADMIN 
router.post('/api/usuarios', (req, res) => {
    (0, admin_1.crearAdmin)(req, res);
});
router.get('/api/get-salas-publicas', (req, res) => {
    (0, admin_1.getUsuario)(req, res);
});
router.get('/api/usuarios/:idUsuario', (req, res) => {
    (0, admin_1.getUsuario)(req, res);
});
router.get('/api/usuarios', (req, res) => {
    (0, admin_1.getUsuarios)(req, res);
});
router.get('/api/jugadores', (req, res) => {
    (0, admin_1.getJugadores)(req, res);
});
router.post('/api/login-admin', (req, res) => {
    (0, admin_1.loginAdmin)(req, res);
});
router.get('/api/login-admin/renew', (req, res) => {
    (0, admin_1.renewTokenAdmin)(req, res);
});
router.post('/api/evento-vip', [
    validarJWT,
], (req, res) => {
    (0, salas_1.crearSalaVIP)(req, res);
});
router.get('/api/admin/juegos-vip', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerJuegosVip)(req, res);
});
router.post('/api/notificaciones', [
    validarJWT,
], (req, res) => {
    (0, push_1.crearNotificacion)(req, res);
});
router.get('/api/notificaciones', [
    validarJWT,
], (req, res) => {
    (0, push_1.getNotificaciones)(req, res);
});
router.get('/api/admin/juegos-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerSalaVIP)(req, res);
});
router.get('/api/admin/ganadores-juego-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerGanadoresSalaVIP)(req, res);
});
router.put('/api/admin/evento-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.actualizarSalaVIP)(req, res);
});
router.delete('/api/admin/evento-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.eliminarSalaVIP)(req, res);
});
router.get('/api/admin/jugadores-partida-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerJugadoresSalaVIP)(req, res);
});
router.get('/api/admin/jugadores-pendientes-partida-vip/:idSala/:campo', [
    validarJWT,
], (req, res) => {
    (0, salas_1.traerJugadoresPendientesSalaVIP)(req, res);
});
router.get('/api/admin/jugadores-sala/:idSala', [
    validarJWT,
], (req, res) => {
    (0, partida_1.getJugadoresPartida)(req, res);
});
router.post('/api/admin/jugadores-partida-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.agregarJugadorSalaVIP)(req, res);
});
router.put('/api/admin/jugadores-partida-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.actualizarJugadorSalaVIP)(req, res);
});
router.post('/api/admin/eliminar-jugadores-partida-vip/:idSala', [
    validarJWT,
], (req, res) => {
    (0, salas_1.eliminarJugadorSalaVIP)(req, res);
});
// CODIGOS        
router.post('/api/admin/codigo', (req, res) => {
    (0, codigos_1.generarCodigo)(req, res);
});
router.get('/api/admin/codigos', (req, res) => {
    (0, codigos_1.getCodigos)(req, res);
});
router.delete('/api/admin/codigos/:id', (req, res) => {
    (0, codigos_1.eliminaCodigo)(req, res);
});
router.post('/api/cambia-codigo', [
    validarJWT,
], (req, res) => {
    (0, codigos_1.cambiarCodigo)(req, res);
});
exports.default = router;
