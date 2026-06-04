"use strict";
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
const jugador_1 = __importDefault(require("./jugador"));
const Jugador = require('../models/jugador.model');
const PartidaVip = require('../models/partidavip.model');
const Tablero = require('../models/tablero.model');
const validar_jwt_1 = require("../middlewares/validar-jwt");
class Partida {
    constructor() {
        this.idPartida = '';
        this.idSocketHost = '';
        this.jugadores = [];
        this.inscritos = [];
        this.ganadores = [];
        this.cartasSacadas = [];
        this.tiradas = 0;
        this.acumuladoMonedasTirada = 0;
        this.nivelSala = 'free';
        this.tablerosDisponibles = 4;
        this.estatusPartida = 'A'; // A - espera B - Juego iniciado
        this.gananciasPorTirada = [];
        this.gananciaVip = 0;
        this.tipoSala = 'A'; //Sala publica o privada
        this.tiempoCarta = 'A';
        this.tipoJuego = 'A'; //Tipo sala
        this.totalTiradas = 'A';
        this._numeroJuegos = [
            { idNumero: 'A0', valor: 0 },
            { idNumero: 'A1', valor: 1 },
            { idNumero: 'D', valor: 2 },
            { idNumero: 'A3', valor: 3 },
            { idNumero: 'A4', valor: 4 },
            { idNumero: 'A', valor: 5 },
            { idNumero: 'A6', valor: 6 },
            { idNumero: 'A7', valor: 7 },
            { idNumero: 'A8', valor: 8 },
            { idNumero: 'A9', valor: 9 },
            { idNumero: 'B', valor: 10 },
            { idNumero: 'B11', valor: 11 },
            { idNumero: 'B12', valor: 12 },
            { idNumero: 'B13', valor: 13 },
            { idNumero: 'B14', valor: 14 },
            { idNumero: 'C', valor: 15 },
            { idNumero: 'C16', valor: 16 },
            { idNumero: 'D17', valor: 17 },
            { idNumero: 'D18', valor: 18 },
            { idNumero: 'D19', valor: 19 },
            { idNumero: 'D20', valor: 20 },
            { idNumero: 'D21', valor: 21 },
            { idNumero: 'D22', valor: 22 },
            { idNumero: 'D23', valor: 23 },
            { idNumero: 'D24', valor: 24 },
            { idNumero: 'D25', valor: 25 },
            { idNumero: 'D26', valor: 26 },
            { idNumero: 'D27', valor: 27 },
            { idNumero: 'D28', valor: 28 },
            { idNumero: 'D29', valor: 29 },
            { idNumero: 'D30', valor: 30 },
            { idNumero: 'D31', valor: 31 },
            { idNumero: 'D32', valor: 32 },
            { idNumero: 'D33', valor: 33 },
            { idNumero: 'D34', valor: 34 },
            { idNumero: 'D35', valor: 35 },
            { idNumero: 'D36', valor: 36 },
            { idNumero: 'D37', valor: 37 },
            { idNumero: 'D38', valor: 38 },
            { idNumero: 'D39', valor: 39 },
            { idNumero: 'D40', valor: 40 },
            { idNumero: 'D41', valor: 41 },
            { idNumero: 'D42', valor: 42 },
            { idNumero: 'D43', valor: 43 },
            { idNumero: 'D44', valor: 44 },
            { idNumero: 'D45', valor: 45 },
            { idNumero: 'D46', valor: 46 },
            { idNumero: 'D47', valor: 47 },
            { idNumero: 'D48', valor: 48 },
            { idNumero: 'D49', valor: 49 },
            { idNumero: 'D50', valor: 50 },
            { idNumero: 'D51', valor: 51 },
            { idNumero: 'D52', valor: 52 },
            { idNumero: 'D53', valor: 53 },
            { idNumero: 'D54', valor: 54 },
            { idNumero: 'D55', valor: 55 },
            { idNumero: 'D56', valor: 56 },
            { idNumero: 'D57', valor: 57 },
            { idNumero: 'D58', valor: 58 },
            { idNumero: 'D59', valor: 59 },
            { idNumero: 'D60', valor: 60 },
            { idNumero: 'D61', valor: 61 },
            { idNumero: 'D62', valor: 62 },
            { idNumero: 'D63', valor: 63 },
            { idNumero: 'D64', valor: 64 },
            { idNumero: 'D65', valor: 65 },
            { idNumero: 'D66', valor: 66 },
            { idNumero: 'D67', valor: 67 },
            { idNumero: 'D68', valor: 68 },
            { idNumero: 'D69', valor: 69 },
            { idNumero: 'D70', valor: 70 },
            { idNumero: 'D71', valor: 71 },
            { idNumero: 'D72', valor: 72 },
            { idNumero: 'D73', valor: 73 },
            { idNumero: 'D74', valor: 74 },
            { idNumero: 'D75', valor: 75 },
            { idNumero: 'D76', valor: 76 },
            { idNumero: 'D77', valor: 77 },
            { idNumero: 'D78', valor: 78 },
            { idNumero: 'D79', valor: 79 },
            { idNumero: 'D80', valor: 80 },
            { idNumero: 'D81', valor: 81 },
            { idNumero: 'D82', valor: 82 },
            { idNumero: 'D83', valor: 83 },
            { idNumero: 'D84', valor: 84 },
            { idNumero: 'D85', valor: 85 },
            { idNumero: 'D86', valor: 86 },
            { idNumero: 'D87', valor: 87 },
            { idNumero: 'D88', valor: 88 },
            { idNumero: 'D89', valor: 89 },
            { idNumero: 'D90', valor: 90 },
            { idNumero: 'D91', valor: 91 },
            { idNumero: 'D92', valor: 92 },
            { idNumero: 'D93', valor: 93 },
            { idNumero: 'D94', valor: 94 },
            { idNumero: 'D95', valor: 95 },
            { idNumero: 'D96', valor: 96 },
            { idNumero: 'D97', valor: 97 },
            { idNumero: 'D98', valor: 98 },
            { idNumero: 'D99', valor: 99 },
            { idNumero: 'D100', valor: 100 }
        ];
    }
    toObject() {
        return {
            idPartida: this.idPartida,
            idSocketHost: this.idSocketHost,
            jugadores: this.jugadores,
            inscritos: this.inscritos,
            ganadores: this.ganadores,
            tiradas: this.tiradas,
            tipoSala: this.tipoSala,
            tiempoCarta: this.tiempoCarta,
            tipoJuego: this.tipoJuego,
            totalTiradas: this.totalTiradas,
            estatusPartida: this.estatusPartida,
            tablerosDisponibles: this.tablerosDisponibles,
            cartasSacadas: this.cartasSacadas
        };
    }
    contarGanadoresTirada(tirada) {
        let ganadores = 0;
        for (let i = 0; i < this.ganadores.length; i++) {
            if (this.ganadores[i].tirada == tirada) {
                ganadores++;
            }
        }
        if (ganadores == 0) {
            return 1;
        }
        return ganadores;
    }
    getGanadasJugador(idJugador) {
        let partidasGanadasA = [];
        for (let i = 0; i < this.ganadores.length; i++) {
            if (this.ganadores[i].idJugador == idJugador) {
                this.ganadores[i].ganadoresTirada = this.contarGanadoresTirada(this.ganadores[i].tirada);
                partidasGanadasA.push(this.ganadores[i]);
            }
        }
        return partidasGanadasA;
    }
    getGananciasJugador(idSocket) {
        let juga = this.jugadores.filter((jugador) => {
            return jugador.idSocket == idSocket;
        });
        let idJugador = '';
        if (juga.length > 0) {
            idJugador = juga[0].idJugador;
        }
        let ganadas = this.getGanadasJugador(idJugador);
        return ganadas;
    }
    setVIP() {
        this.nivelSala = 'vip';
    }
    getTipoSala() {
        return this.nivelSala;
    }
    setHost(idSocket, nombre, idJugador) {
        this.idSocketHost = idSocket;
    }
    agregarAdmin(idSocket, nombre, idJugador) {
        let jugador = new jugador_1.default();
        jugador.idSocket = idSocket;
        jugador.nombre = nombre;
        jugador.idJugador = idJugador;
        this.idSocketHost = idSocket;
        this.jugadores.push(jugador);
    }
    agregarPersona(idSocket, nombre) {
        let jugador = new jugador_1.default();
        jugador.idSocket = idSocket;
        jugador.nombre = nombre;
        this.jugadores.push(jugador);
    }
    getPersona(idJugadorSocket) {
        let persona = this.jugadores.filter(jugador => jugador.idSocket === idJugadorSocket)[0];
        return persona;
    }
    getJugadores() {
        return this.jugadores;
    }
    borrarJugador(idJugadorSocket) {
        let personaBorrada = this.getPersona(idJugadorSocket);
        this.jugadores = this.jugadores.filter(jugador => jugador.idSocket != idJugadorSocket);
        return this.jugadores;
    }
    desconectarJugador(idJugadorSocket) {
        let personaBorrada = this.getPersona(idJugadorSocket);
        this.jugadores = this.jugadores.filter(jugador => jugador.idSocket != idJugadorSocket);
        return this.jugadores;
    }
    agregarTableroJugador(idJugadorSocket, idTablero) {
        console.log('partida.ts | Agregar tablero jugador');
        console.log('partida.ts | this.jugadores', this.jugadores);
        let tableros = [];
        for (let i = 0; i < this.jugadores.length; i++) {
            if (this.jugadores[i].idSocket == idJugadorSocket) {
                this.jugadores[i].tableros.push(idTablero);
                tableros = this.jugadores[i].tableros;
            }
        }
        return tableros;
    }
    retirarTableroJugador(idJugadorSocket, idTablero) {
        console.log('partida.ts | Retirar tablero jugador');
        let tableros = [];
        for (let i = 0; i < this.jugadores.length; i++) {
            if (this.jugadores[i].idSocket == idJugadorSocket) {
                this.jugadores[i].tableros = this.jugadores[i].tableros.filter(tablero => tablero != idTablero);
                tableros = this.jugadores[i].tableros;
            }
        }
        return tableros;
    }
    cambiarEstatusJugador(idJugadorSocket, estatus) {
        console.log('partida.ts | Retirar tablero jugador');
        let jugadores = [];
        for (let i = 0; i < this.jugadores.length; i++) {
            if (this.jugadores[i].idSocket == idJugadorSocket) {
                this.jugadores[i].estatusJugador = estatus;
                jugadores = this.jugadores;
            }
        }
        return jugadores;
    }
    getIdSocketJugador(idJugador) {
        console.log('partida.ts | getIdSocketJugador');
        for (let i = 0; i < this.jugadores.length; i++) {
            if (this.jugadores[i].idJugador == idJugador) {
                return this.jugadores[i].idSocket;
            }
        }
        return '';
    }
    sacarCarta(idCarta) {
        this.cartasSacadas.push(idCarta);
    }
    // FUNCIÓN PARA GANAR OFFLINE 
    validarTableros() {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("validarTablero");
            let ganadores = [];
            try {
                if (this.getTipoSala() == 'vip') {
                    const partida = yield PartidaVip.findOne({ idPartida: this.idPartida }).populate(' inscritos.idJugador ');
                    for (let i = 0; i < partida.inscritos.length; i++) {
                        let jugador = partida.inscritos[i].idJugador;
                        for (let j = 0; j < jugador.tableros.length; j++) {
                            if (partida.inscritos[i].tablerosRegistrados.includes(jugador.tableros[j]._id)) {
                                let respuestaGanador = yield this.validarTablero({
                                    idTablero: jugador.tableros[j]._id,
                                    cartas: jugador.tableros[j].cartas
                                });
                                if (respuestaGanador.estatus) {
                                    console.log("GANADOR!!! ");
                                    ganadores.push({
                                        idJugador: jugador._id,
                                        idTablero: jugador.tableros[j]._id,
                                        cartas: jugador.tableros[j].cartas
                                    });
                                    partida.ganadores.push({
                                        idJugador: jugador._id,
                                        partida: this.tiradas,
                                        victoria: this.tipoJuego,
                                        tablero: jugador.tableros[j].cartas,
                                        cartas: this.cartasSacadas,
                                        cartasGanadoras: respuestaGanador.cartas
                                    });
                                    let guardado = yield PartidaVip.findOneAndUpdate({ idPartida: this.idPartida }, partida, { new: true });
                                    console.log("ACTUALIZADO GANADORES ");
                                    let montoTirada = 0;
                                    try {
                                        montoTirada = guardado.tiradas[this.tiradas - 1].gananciaTirada;
                                    }
                                    catch (_a) {
                                        montoTirada = 0;
                                    }
                                    this.ganadores.push({
                                        idSocketJugador: this.getIdSocketJugador(jugador._id),
                                        tipoJuego: this.tipoJuego,
                                        idJugador: jugador._id,
                                        nombre: jugador.nombre,
                                        idTablero: jugador.tableros[j]._id,
                                        tirada: this.tiradas,
                                        tablero: jugador.tableros[j].cartas,
                                        cartas: this.cartasSacadas,
                                        montoTirada: montoTirada,
                                        cartasGanadoras: respuestaGanador.cartas,
                                        ganadoresTirada: 1
                                    });
                                    let ganadoresTirada = 0;
                                    for (let h = 0; h < this.ganadores.length; h++) {
                                        if (this.ganadores[h].tirada == this.tiradas) {
                                            ganadoresTirada++;
                                        }
                                    }
                                    for (let h = 0; h < this.ganadores.length; h++) {
                                        if (this.ganadores[h].tirada == this.tiradas) {
                                            this.ganadores[h].ganadoresTirada = ganadoresTirada;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            catch (exc) {
                console.log(exc);
            }
            return ganadores;
        });
    }
    reiniciarGanadores() {
        this.ganadores = [];
    }
    reiniciarCartas() {
        this.cartasSacadas = [];
    }
    reiniciarTodo() {
        this.reiniciarCartas();
        this.reiniciarGanadores();
        this.tiradas = 0;
    }
    validarTablero(tableroValidar) {
        let cartas = tableroValidar.cartas;
        let idTablero = tableroValidar.idTablero;
        let cartasGanadoras = [];
        /*
        console.log('this.tipoJuego', this.tipoJuego);
        console.log('tableroValidar', tableroValidar );
        console.log('partida.ts | validarTablero -' ,cartas);
        console.log('partida.ts | this.cartasSacadas  -' ,this.cartasSacadas);
        console.log('partida.ts | esquinaIzquierda -' , this.cartasSacadas.indexOf( cartas[0] ));
        console.log('partida.ts | this.cartasSacadas  -' ,this.cartasSacadas);
        */
        let respuesta = false;
        switch (this.tipoJuego) {
            case 'A': // NORMAL
                console.log("Victoria Normal - A ");
                //Verticales
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[4]) != -1 && this.cartasSacadas.indexOf(cartas[8]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1) {
                    respuesta = true;
                    console.log('A - Verticales - 0,4,8,12');
                    cartasGanadoras = ['0', '4', '8', '12'];
                }
                if (this.cartasSacadas.indexOf(cartas[1]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[13]) != -1) {
                    respuesta = true;
                    console.log('A - Verticales - 1,5,9,13');
                    cartasGanadoras = ['1', '5', '9', '13'];
                }
                if (this.cartasSacadas.indexOf(cartas[2]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[14]) != -1) {
                    respuesta = true;
                    console.log('A - Verticales - 2,6,10,14');
                    cartasGanadoras = ['2', '6', '10', '14'];
                }
                if (this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[7]) != -1 && this.cartasSacadas.indexOf(cartas[11]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('A - Verticales - 3,7,11,15');
                    cartasGanadoras = ['3', '7', '11', '15'];
                }
                //Horizontales
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[1]) != -1 && this.cartasSacadas.indexOf(cartas[2]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1) {
                    respuesta = true;
                    console.log('A - Horizontales - 0,1,2,3');
                    cartasGanadoras = ['0', '1', '2', '3'];
                }
                if (this.cartasSacadas.indexOf(cartas[4]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[7]) != -1) {
                    respuesta = true;
                    console.log('A - Horizontales - 4,5,6,7');
                    cartasGanadoras = ['4', '5', '6', '7'];
                }
                if (this.cartasSacadas.indexOf(cartas[8]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[11]) != -1) {
                    respuesta = true;
                    console.log('A - Horizontales - 8,9,10,11');
                    cartasGanadoras = ['8', '9', '10', '11'];
                }
                if (this.cartasSacadas.indexOf(cartas[12]) != -1 && this.cartasSacadas.indexOf(cartas[13]) != -1 && this.cartasSacadas.indexOf(cartas[14]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('A - Horizontales - 12,13,14,15');
                    cartasGanadoras = ['12', '13', '14', '15'];
                }
                //4 esquinas 
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('A - 4 esquinas - 0,3,12,15');
                    cartasGanadoras = ['0', '3', '12', '15'];
                }
                //Diagonales
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('A - Diagonales - 0,5,10,15');
                    cartasGanadoras = ['0', '5', '10', '15'];
                }
                if (this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1) {
                    respuesta = true;
                    console.log('A - Diagonales - 3,6,9,12');
                    cartasGanadoras = ['3', '6', '9', '12'];
                }
                //Cuadros 4 figuras
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[1]) != -1 && this.cartasSacadas.indexOf(cartas[4]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 0,1,4,5');
                    cartasGanadoras = ['0', '1', '4', '5'];
                }
                if (this.cartasSacadas.indexOf(cartas[2]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[7]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 2,3,6,7');
                    cartasGanadoras = ['2', '3', '6', '7'];
                }
                if (this.cartasSacadas.indexOf(cartas[8]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1 && this.cartasSacadas.indexOf(cartas[13]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 8,9,12,13');
                    cartasGanadoras = ['8', '9', '12', '13'];
                }
                if (this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[11]) != -1 && this.cartasSacadas.indexOf(cartas[14]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 10,11,14,15');
                    cartasGanadoras = ['10', '11', '14', '15'];
                }
                if (this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 5,6,9,10');
                    cartasGanadoras = ['5', '6', '9', '10'];
                }
                if (this.cartasSacadas.indexOf(cartas[1]) != -1 && this.cartasSacadas.indexOf(cartas[2]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 1,2,5,6');
                    cartasGanadoras = ['1', '2', '5', '6'];
                }
                if (this.cartasSacadas.indexOf(cartas[4]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[8]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 4,5,8,9');
                    cartasGanadoras = ['4', '5', '8', '9'];
                }
                if (this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[7]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[11]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 6,7,10,11');
                    cartasGanadoras = ['6', '7', '10', '11'];
                }
                if (this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[13]) != -1 && this.cartasSacadas.indexOf(cartas[14]) != -1) {
                    respuesta = true;
                    console.log('A - 4 figuras - 9,10,13,14');
                    cartasGanadoras = ['9', '10', '13', '14'];
                }
                break;
            case 'B': // POZO
                console.log("Victoria POZO - B");
                if (this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1) {
                    respuesta = true;
                    console.log('B - POZO - 5,6,9,10');
                    cartasGanadoras = ['5', '6', '9', '10'];
                }
                break;
            case 'C': // 4 ESQUINAS
                console.log("Victoria 4 ESQUINAS - C ");
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('C - 4 ESQUINAS - 0,3,12,15');
                    cartasGanadoras = ['0', '3', '12', '15'];
                }
                break;
            case 'D': // TABLA LLENA
                console.log("Victoria TABLA LLENA - D");
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[1]) != -1 && this.cartasSacadas.indexOf(cartas[2]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[4]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[7]) != -1 && this.cartasSacadas.indexOf(cartas[8]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[11]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1 && this.cartasSacadas.indexOf(cartas[13]) != -1 && this.cartasSacadas.indexOf(cartas[14]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    respuesta = true;
                    console.log('D - TABLA LLENA - 0,1,2,....,15');
                    cartasGanadoras = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'];
                }
                break;
            case 'E': // 7 LOCO
                console.log("Victoria 7 LOCO - E");
                let sumadas = 0;
                if (this.cartasSacadas.indexOf(cartas[0]) != -1) {
                    cartasGanadoras.push('0');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[1]) != -1) {
                    cartasGanadoras.push('1');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[2]) != -1) {
                    cartasGanadoras.push('2');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[3]) != -1) {
                    cartasGanadoras.push('3');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[4]) != -1) {
                    cartasGanadoras.push('4');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[5]) != -1) {
                    cartasGanadoras.push('5');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[6]) != -1) {
                    cartasGanadoras.push('6');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[7]) != -1) {
                    cartasGanadoras.push('7');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[8]) != -1) {
                    cartasGanadoras.push('8');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[9]) != -1) {
                    cartasGanadoras.push('9');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[10]) != -1) {
                    cartasGanadoras.push('10');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[11]) != -1) {
                    cartasGanadoras.push('11');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[12]) != -1) {
                    cartasGanadoras.push('12');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[13]) != -1) {
                    cartasGanadoras.push('13');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[14]) != -1) {
                    cartasGanadoras.push('14');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    cartasGanadoras.push('15');
                    sumadas++;
                    if (sumadas == 7) {
                        respuesta = true;
                        break;
                    }
                }
                if (sumadas >= 7) {
                    respuesta = true;
                    console.log('E - 7 LOCO');
                }
                break;
            case 'F': // CRUZADA
                console.log("Victoria CRUZADA - F");
                if (this.cartasSacadas.indexOf(cartas[0]) != -1 && this.cartasSacadas.indexOf(cartas[5]) != -1 && this.cartasSacadas.indexOf(cartas[10]) != -1 && this.cartasSacadas.indexOf(cartas[15]) != -1 && this.cartasSacadas.indexOf(cartas[3]) != -1 && this.cartasSacadas.indexOf(cartas[6]) != -1 && this.cartasSacadas.indexOf(cartas[9]) != -1 && this.cartasSacadas.indexOf(cartas[12]) != -1) {
                    respuesta = true;
                    cartasGanadoras = ['0', '5', '10', '15', '3', '6', '9', '12'];
                    console.log('F - CRUZADA - 0,5,10,15,3,6,9,12');
                }
                break;
            case 'G': // 2 LOCO
                console.log("Victoria 2 LOCO - G");
                let sumadas2 = 0;
                if (this.cartasSacadas.indexOf(cartas[0]) != -1) {
                    cartasGanadoras.push('0');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[1]) != -1) {
                    cartasGanadoras.push('1');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[2]) != -1) {
                    cartasGanadoras.push('2');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[3]) != -1) {
                    cartasGanadoras.push('3');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[4]) != -1) {
                    cartasGanadoras.push('4');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[5]) != -1) {
                    cartasGanadoras.push('5');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[6]) != -1) {
                    cartasGanadoras.push('6');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[7]) != -1) {
                    cartasGanadoras.push('7');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[8]) != -1) {
                    cartasGanadoras.push('8');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[9]) != -1) {
                    cartasGanadoras.push('9');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[10]) != -1) {
                    cartasGanadoras.push('10');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[11]) != -1) {
                    cartasGanadoras.push('11');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[12]) != -1) {
                    cartasGanadoras.push('12');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[13]) != -1) {
                    cartasGanadoras.push('13');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[14]) != -1) {
                    cartasGanadoras.push('14');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (this.cartasSacadas.indexOf(cartas[15]) != -1) {
                    cartasGanadoras.push('15');
                    sumadas2++;
                    if (sumadas2 == 2) {
                        respuesta = true;
                        break;
                    }
                }
                if (sumadas2 >= 2) {
                    respuesta = true;
                    console.log('G - 2 LOCO');
                }
                break;
        }
        if (respuesta) {
            console.log("GANADOR");
        }
        return { estatus: respuesta, cartas: cartasGanadoras };
    }
    validarGanador(idJugadorSocket, idTablero, token) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('partida.ts | validarGanador');
            let cartasGanadoras = [];
            let respuesta = (0, validar_jwt_1.jwtValido)(token);
            const idUsuario = respuesta.idUsuario;
            if (respuesta.estatus) {
                console.log('Token válido');
                let tableros = [];
                let tableroSeleccionado = '';
                //console.log('partida.ts | validarGanador - respuesta',respuesta);
                //Validamos que el jugador tenga el tablero
                for (let i = 0; i < this.jugadores.length; i++) {
                    //validamos nuestro jugador
                    if (this.jugadores[i].idSocket == idJugadorSocket) {
                        tableros = this.jugadores[i].tableros;
                        // Encontrado el jugador, buscamos el tablero
                        //console.log('partida.ts | validarGanador - tableros',tableros);
                        for (let j = 0; j < tableros.length; j++) {
                            if (idTablero == tableros[j]) {
                                tableroSeleccionado = idTablero;
                                // console.log('partida.ts | validarGanador - tableroSeleccionado', tableroSeleccionado);
                            }
                        }
                    }
                }
                if (tableroSeleccionado != '') {
                    const jugadorDB = yield Jugador.findById(respuesta.idUsuario);
                    let tablerosJugador = jugadorDB.tableros;
                    if (tablerosJugador.length == 0) {
                        return { respuesta: false, mensaje: "No tienes tableros activos " };
                    }
                    for (let j = 0; j < tablerosJugador.length; j++) {
                        if (tableroSeleccionado == tablerosJugador[j]._id) {
                            let ganador = yield this.validarTablero(tablerosJugador[j]);
                            let validarSiGano = ganador.estatus;
                            let cartasGanadoras = ganador.cartas;
                            console.log('respuestaAqui', validarSiGano);
                            if (validarSiGano) {
                                //Solo si es VIP lo buscamos y guardamos en la base de datos
                                let montoTirada = 0;
                                if (this.nivelSala == 'vip') {
                                    try {
                                        const partidaDB = yield PartidaVip.findOne({ idPartida: this.idPartida });
                                        if (!partidaDB) {
                                            console.log("No está la partida con id : ", this.idPartida);
                                        }
                                        else {
                                            let cartasTablero = tablerosJugador[j].cartas;
                                            console.log("partidaDB.inscritos ", partidaDB.inscritos);
                                            console.log("partidaDB.porcentaje ", partidaDB.porcentaje);
                                            console.log("partidaDB.costo ", partidaDB.costo);
                                            //montoTirada = partidaDB.inscritos.length * ( 1 - partidaDB.porcentaje/100 ) * partidaDB.costo;
                                            try {
                                                montoTirada = partidaDB.tiradas[this.tiradas - 1].gananciaTirada;
                                            }
                                            catch (_a) {
                                                montoTirada = 0;
                                            }
                                            this.gananciasPorTirada = partidaDB.tiradas;
                                            if (false) { //Usuarios VIP 
                                                partidaDB.ganadores.push({
                                                    idJugador: jugadorDB._id,
                                                    partida: this.tiradas,
                                                    victoria: this.tipoJuego,
                                                    tablero: cartasTablero,
                                                    cartas: this.cartasSacadas,
                                                    cartasGanadoras: cartasGanadoras
                                                });
                                                let guardado = yield PartidaVip.findOneAndUpdate({ idPartida: this.idPartida }, partidaDB, { new: true });
                                            }
                                        }
                                    }
                                    catch (e) {
                                        console.log("Error al guardar ganador partida VIP ", e);
                                    }
                                }
                                if (this.nivelSala != 'vip') {
                                    this.ganadores.push({
                                        idSocketJugador: idJugadorSocket,
                                        tipoJuego: this.tipoJuego,
                                        idJugador: jugadorDB._id,
                                        nombre: jugadorDB.nombre,
                                        idTablero: idTablero,
                                        tirada: this.tiradas,
                                        tablero: tablerosJugador[j].cartas,
                                        cartas: this.cartasSacadas,
                                        montoTirada: montoTirada,
                                        cartasGanadoras: cartasGanadoras,
                                        ganadoresTirada: 1
                                    });
                                    let ganadoresTirada = 0;
                                    for (let h = 0; h < this.ganadores.length; h++) {
                                        if (this.ganadores[h].tirada == this.tiradas) {
                                            ganadoresTirada++;
                                        }
                                    }
                                    for (let h = 0; h < this.ganadores.length; h++) {
                                        if (this.ganadores[h].tirada == this.tiradas) {
                                            this.ganadores[h].ganadoresTirada = ganadoresTirada;
                                        }
                                    }
                                }
                            }
                            if (validarSiGano) {
                                return { respuesta: true, mensaje: "¡Felicidades! Ganaste" };
                            }
                            else {
                                return { respuesta: false, mensaje: "El tablero no es ganador" };
                            }
                        }
                    }
                    return { respuesta: false, mensaje: "Ningún tablero es ganador" };
                }
            }
            else {
                console.log('Token inválido');
                return { respuesta: false, mensaje: "Token de sesión inválido" };
            }
            return { respuesta: false, mensaje: "Error general al validar tablero" };
            ;
        });
    }
    get valorNumeroJuegos() {
        let result = this._numeroJuegos.find(numeroJuegos => {
            return numeroJuegos.idNumero === this.totalTiradas;
        });
        return result.valor;
    }
    getClaveTirada(tirada) {
        let result = this._numeroJuegos.find(numeroJuegos => {
            return numeroJuegos.valor === tirada;
        });
        return result.idNumero;
    }
    marcarTirada() {
        if (this.tiradas <= this.valorNumeroJuegos) {
            this.tiradas++;
            return true;
        }
        return false;
    }
    crearTablerosJugador(idJugador, totalFinal) {
        return __awaiter(this, void 0, void 0, function* () {
            let jugadorDB = yield Jugador.findById(idJugador);
            if (jugadorDB.tableros.length >= totalFinal) {
                return jugadorDB;
            }
            for (let i = 0; jugadorDB.tableros.length < totalFinal; i++) {
                let cartas_inicio = [
                    '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54'
                ];
                cartas_inicio.sort(() => (Math.random() > .5) ? 1 : -1);
                cartas_inicio.sort(() => (Math.random() > .5) ? 1 : -1);
                cartas_inicio.sort(() => (Math.random() > .5) ? 1 : -1);
                cartas_inicio.sort(() => (Math.random() > .5) ? 1 : -1);
                let cartas = cartas_inicio.slice(0, 16);
                console.log('cartas');
                console.log(cartas);
                jugadorDB.tableros.push({ cartas, idTablero: '' });
            }
            let jugadorDBUpdate = yield Jugador.findByIdAndUpdate(idJugador, jugadorDB, { new: true });
            return jugadorDBUpdate;
        });
    }
    cargarDatosPartidaVip() {
        return __awaiter(this, void 0, void 0, function* () {
            const partidaDB = yield PartidaVip.findOne({ idPartida: this.idPartida });
            for (let i = 0; i < partidaDB.inscritos.length; i++) {
                try {
                    let jugadorDB = yield this.crearTablerosJugador(partidaDB.inscritos[i].idJugador, partidaDB.inscritos[i].tableros);
                    console.log("------");
                    console.log("idJugador: ", partidaDB.inscritos[i].idJugador);
                    console.log("TablerosAntes: ", partidaDB.inscritos[i].tableros);
                    console.log("------");
                    let tablerosPendientesJugador = jugadorDB.tableros.filter((r) => {
                        let esta = !partidaDB.inscritos[i].tablerosRegistrados.includes(r._id);
                        console.log(esta, '=', r._id);
                        return esta;
                    });
                    console.log("------");
                    console.log("Pendientes", tablerosPendientesJugador);
                    let tablerosPendOrdenados = tablerosPendientesJugador.sort(() => (Math.random() > .5) ? 1 : -1);
                    tablerosPendOrdenados = tablerosPendOrdenados.sort(() => (Math.random() > .5) ? 1 : -1);
                    tablerosPendOrdenados = tablerosPendOrdenados.sort(() => (Math.random() > .5) ? 1 : -1);
                    tablerosPendOrdenados = tablerosPendOrdenados.sort(() => (Math.random() > .5) ? 1 : -1);
                    console.log("------");
                    console.log("Ordenados", tablerosPendOrdenados);
                    console.log("------");
                    console.log("DESORDENADOS");
                    for (let j = 0; j < tablerosPendOrdenados.length; j++) {
                        console.log(tablerosPendOrdenados[j]._id);
                    }
                    console.log("------");
                    console.log("Tableros antes: ", partidaDB.inscritos[i].tablerosRegistrados);
                    console.log("------");
                    for (let j = 0; partidaDB.inscritos[i].tablerosRegistrados.length < partidaDB.inscritos[i].tableros; j++) {
                        partidaDB.inscritos[i].tablerosRegistrados.push(tablerosPendOrdenados[j]._id);
                        console.log("Se inserta: ", tablerosPendOrdenados[j]._id);
                    }
                    console.log("Tableros despues: ", partidaDB.inscritos[i].tablerosRegistrados);
                    console.log("------");
                }
                catch (err) {
                    console.log(err);
                }
            }
            console.log("Guardando: ", partidaDB);
            let guardado = yield PartidaVip.findByIdAndUpdate(partidaDB._id, partidaDB, { new: true });
        });
    }
}
exports.default = Partida;
