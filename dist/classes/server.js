"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const environment_1 = require("../global/environment");
const socket_io_1 = __importDefault(require("socket.io"));
const http_1 = __importDefault(require("http"));
const socket = __importStar(require("../sockets/socket"));
const partida_1 = __importDefault(require("./partida"));
const nanoid_1 = require("nanoid");
const jugador_1 = __importDefault(require("./jugador"));
class Server {
    constructor() {
        this.nombreServidor = 'Prueba servidor';
        this.juegos = [];
        this.app = (0, express_1.default)();
        this.port = environment_1.SERVER_PORT;
        this.httpServer = new http_1.default.Server(this.app);
        this.io = (0, socket_io_1.default)(this.httpServer);
        this.app.use(express_1.default.static('public'));
        //Iniciamos los sockets
        this.escucharSockets();
    }
    static get instance() {
        return this._intance || (this._intance = new this());
    }
    crearPartida(idSocketAdmin, infoPartida) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Server | crearPartida');
            let idExistente = false;
            let idPartida = '';
            try {
                //Creamos el id único de la partida
                do {
                    idExistente = false;
                    let nanoid = yield (0, nanoid_1.customAlphabet)('1234567890ABCDEFGH', 6);
                    idPartida = '' + nanoid();
                    for (let i = 0; i < this.juegos.length; i++) {
                        if (this.juegos[i].idPartida == idPartida) {
                            idExistente = true;
                        }
                    }
                } while (idExistente);
                //Creamos la partida y agregamos todos los datos
                let partidanueva = new partida_1.default();
                partidanueva.idPartida = idPartida;
                partidanueva.tipoSala = infoPartida.tipoSala;
                partidanueva.tiempoCarta = infoPartida.tiempoCarta;
                partidanueva.tipoJuego = infoPartida.tipoJuego;
                partidanueva.totalTiradas = infoPartida.totalTiradas;
                partidanueva.agregarAdmin(idSocketAdmin, infoPartida.nombre, infoPartida.idJugador);
                //Agregamos la partida a las partidas existentes
                this.juegos.push(partidanueva);
            }
            catch (e) {
                console.log('Excepción - Server | crearPartida ', e);
            }
            return idPartida;
        });
    }
    crearPartidaVIP(idSocketAdmin, infoPartida) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Server | crearPartida');
            let idPartida = infoPartida.codigoSala;
            console.log('Server | crearPartida : codigoSala = ', idPartida);
            try {
                let partidaAhora = this.traerDatosPartida(idPartida);
                if (partidaAhora) {
                    console.log("La partida VIP ya existía " + idPartida);
                    partidaAhora.setHost(idSocketAdmin, infoPartida.nombre, infoPartida.idJugador);
                }
                else {
                    console.log("Se crea la nueva partida VIP " + idPartida);
                    //Creamos la partida y agregamos todos los datos
                    let partidanueva = new partida_1.default();
                    partidanueva.idPartida = idPartida;
                    //partidanueva.tipoSala = infoPartida.tipoSala ;
                    partidanueva.tiempoCarta = infoPartida.tiempoCarta;
                    partidanueva.tipoJuego = infoPartida.tipoJuego;
                    partidanueva.totalTiradas = infoPartida.totalTiradas;
                    partidanueva.nivelSala = 'vip';
                    partidanueva.tipoSala = 'A';
                    partidanueva.cargarDatosPartidaVip();
                    partidanueva.agregarAdmin(idSocketAdmin, infoPartida.nombre, infoPartida.idJugador);
                    //Agregamos la partida a las partidas existentes
                    this.juegos.push(partidanueva);
                }
            }
            catch (e) {
                console.log('Excepción - Server | crearPartida ', e);
            }
            return idPartida;
        });
    }
    actualizarPartidaVIP(idSocketAdmin, infoPartida) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('Server | actualizarPartidaVIP');
            let idPartida = infoPartida.codigoSala;
            console.log('Server | actualizarPartidaVIP : codigoSala = ', idPartida);
            try {
                //Creamos la partida y agregamos todos los datos
                let partidanueva = new partida_1.default();
                partidanueva.idPartida = idPartida;
                partidanueva.tipoSala = 'A';
                partidanueva.tiempoCarta = infoPartida.tiempoCarta;
                partidanueva.tipoJuego = infoPartida.tipoJuego;
                partidanueva.totalTiradas = infoPartida.totalTiradas;
                partidanueva.agregarAdmin(idSocketAdmin, infoPartida.nombre, infoPartida.idJugador);
                //Agregamos la partida a las partidas existentes
                this.juegos.push(partidanueva);
            }
            catch (e) {
                console.log('Excepción - Server | crearPartida ', e);
            }
            console.log('Partida VIP Creada ' + idPartida);
            return idPartida;
        });
    }
    traerDatosPartida(idPartida) {
        console.log('Server | traerDatosPartida');
        let partida = this.juegos.filter(juego => idPartida == juego.idPartida);
        return partida[0];
    }
    traerPartidasAlAzar() {
        console.log('Server | traerDatosPartida');
        let partidas = [];
        let partidasPublicasServidor = this.juegos.filter(partida => partida.tipoSala == 'B');
        if (partidasPublicasServidor.length <= 10) {
            return partidasPublicasServidor;
        }
        do {
            let partidaTemp = partidasPublicasServidor[Math.floor(Math.random() * partidasPublicasServidor.length)];
            let enPartidas = false;
            for (let i = 0; i < partidas.length; i++) {
                if (partidas[i].idPartida == partidaTemp.idPartida) {
                    enPartidas = true;
                }
            }
            if (!enPartidas) {
                partidas.push(partidaTemp);
            }
        } while (partidas.length < 10);
        return partidas;
    }
    eliminarPartida(idPartida) {
        console.log('Server | eliminarPartida');
        this.juegos = this.juegos.filter(juego => idPartida != juego.idPartida);
    }
    sacarClientePartida(idSocketJugador, idPartida) {
        let jugadores = [];
        try {
            console.log('Server | sacarClientePartida - idSocketJugador', idSocketJugador, 'idPartida', idPartida);
            let partida = this.traerDatosPartida(idPartida);
            partida.jugadores = partida.jugadores.filter(jugador => jugador.idSocket != idSocketJugador);
            console.log('partida.jugadores');
            console.log(partida.jugadores);
            jugadores = partida.jugadores;
            if (partida.jugadores.length == 0 && partida.nivelSala == 'free') {
                this.eliminarPartida(idPartida);
            }
        }
        catch (_a) {
            console.error('Server | sacarClientePartida - Error al sacar el cliente de la partida');
        }
        return jugadores;
    }
    ingresarClientePartida(idSocketJugador, idPartida, nombreJugador, idJugador, tablerosDisponibles) {
        try {
            console.log('Server | ingresarClientePartida - idSocketJugador', idSocketJugador, 'idPartida', idPartida, 'idJugador', idJugador);
            let partida = this.traerDatosPartida(idPartida);
            let jugador = new jugador_1.default();
            jugador.idSocket = idSocketJugador;
            jugador.nombre = nombreJugador;
            jugador.idJugador = idJugador;
            jugador.tablerosDisponibles = tablerosDisponibles;
            let jugadorConectado = partida.jugadores.filter((jugadorActivo) => {
                return jugadorActivo.idJugador == idJugador;
            });
            partida.jugadores.push(jugador); //filter( jugador => jugador.idSocket != idSocketJugador)
            return { partida, jugadorConectado };
        }
        catch (_a) {
            console.error('Server | ingresarClientePartida - Error al ingresar el cliente de la partida');
        }
        return new partida_1.default();
    }
    getSalas() {
        return this.juegos;
    }
    escucharSockets() {
        //console.log('Server | escucharSockets');
        //Código de sockets
        console.log('Escuchando conexiones - sockets');
        this.io.on('connection', cliente => {
            console.log('Cliente conectado ', cliente.id);
            // El socket escucha a estas funciones     
            //Funciones de sala
            socket.crearSala(cliente, this);
            socket.crearSalaVIP(cliente, this);
            socket.cerrarSala(cliente, this);
            socket.actualizarSalaVIP(cliente, this);
            socket.actualizarNoPartidaVIP(cliente, this);
            socket.ingresarJugador(cliente, this);
            socket.ingresarJugadorVIP(cliente, this);
            socket.actualizarTipoJuego(cliente, this);
            socket.actualizarTiempoJuego(cliente, this);
            socket.actualizarTipoSala(cliente, this);
            socket.actualizarTotalTiradas(cliente, this);
            socket.marcarInicioJuego(cliente, this);
            socket.actualizarHost(cliente, this);
            //Funciones de jugador
            socket.desconectarPartida(cliente, this);
            socket.usarTableroJuego(cliente, this);
            socket.retirarTableroJuego(cliente, this);
            socket.cambiarEstatusJugador(cliente, this);
            //Funciones de juego
            socket.traerJuegosFree(cliente, this);
            socket.traerTodasSalas(cliente, this);
            socket.sacarCarta(cliente, this);
            socket.validarGanador(cliente, this);
            socket.terminarJuego(cliente, this);
            socket.terminarPartida(cliente, this);
            socket.expulsarJugador(cliente, this);
            socket.reiniciarPartida(cliente, this);
            socket.getJugadoresSala(cliente, this);
            socket.getGananciasJugador(cliente, this);
            socket.getInfoSalaVIP(cliente, this);
            socket.desconectar(cliente, this);
            //Funciones Admin
            socket.enviarMensajeVIP(cliente, this);
        });
    }
    start() {
        //INICIO DEL SOCKET
        this.httpServer.listen(this.port);
        console.log(`Servidor corriendo en el puerto ${this.port} `);
    }
}
exports.default = Server;
