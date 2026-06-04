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
Object.defineProperty(exports, "__esModule", { value: true });
exports.terminarPartida = exports.traerTodasSalas = exports.terminarJuego = exports.validarGanador = exports.sacarCarta = exports.traerJuegosFree = exports.desconectar = exports.desconectarJugador = exports.desconectarPartida = exports.getGananciasJugador = exports.enviarMensajeVIP = exports.getInfoSalaVIP = exports.getJugadoresSala = exports.expulsarJugador = exports.cambiarEstatusJugador = exports.retirarTableroJuego = exports.usarTableroJuego = exports.marcarInicioJuegoVip = exports.marcarInicioJuego = exports.reiniciarPartida = exports.actualizarTotalTiradas = exports.actualizarTipoJuego = exports.actualizarTipoSala = exports.actualizarHost = exports.actualizarNoPartidaVIP = exports.actualizarGananciaJuego = exports.actualizarTiempoJuego = exports.ingresarJugadorVIP = exports.ingresarJugador = exports.actualizarSalaVIP = exports.cerrarSala = exports.crearSalaVIP = exports.crearSala = exports.sacarSalas = exports.getSalasCliente = void 0;
const Jugador = require('../models/jugador.model');
const PartidaVip = require('../models/partidavip.model');
const { generarJWT } = require('../helpers/jwt');
var jwtDecode = require('jwt-decode');
/* FUNCIONES QUE USAN LOS SOCKETS */
const getSalasCliente = (cliente) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //Obtiene las salas en las que está el cliente
        let llavesCliente = Object.keys(cliente.rooms);
        //let idSocketJugador = llavesCliente[0]; //idSocketJugador
        //Si hay mas de una llave en el objeto, son las salas en las que está inscrito
        if (llavesCliente.length > 1) {
            console.log('sockets.ts | getSalasCliente - llavesCliente ', llavesCliente);
            for (let i = 1; i < llavesCliente.length; i++) {
                let idRoom = llavesCliente[i];
                //Devolvemos la sala (En teoria solo debería tener una)
                return idRoom;
            }
        }
        else {
            console.log('sockets.ts | getSalasCliente - No hay salas');
        }
        return '';
    }
    catch (_a) {
        console.error('socket.ts | getSalasCliente - Error');
        return '';
    }
});
exports.getSalasCliente = getSalasCliente;
const sacarSalas = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    let jugadores = [];
    try {
        //Obtiene las salas en las que está el cliente
        let llavesCliente = Object.keys(cliente.rooms);
        let idSocketJugador = llavesCliente[0]; //idSocketJugador
        //Si hay mas de una llave en el objeto, son las salas en las que está inscrito
        if (llavesCliente.length > 1) {
            console.log('sockets.ts | sacarSalas - llavesCliente ', llavesCliente);
            for (let i = 1; i < llavesCliente.length; i++) {
                let idRoom = llavesCliente[i];
                //Sacamos el idSocketJugador de las salas
                cliente.leave(idRoom); // Lo sacamos de las salas en el socket
                jugadores = servidor.sacarClientePartida(idSocketJugador, idRoom); //Lo quitamos de la lista del juego
            }
        }
        else {
            console.log('sockets.ts | sacarSalas - No hay salones a los que desconectar');
        }
    }
    catch (_a) {
        console.error('socket.ts | sacarSalas - Error');
    }
    return jugadores;
});
exports.sacarSalas = sacarSalas;
/* FUNCIONES DE LOS SOCKETS  */
const crearSala = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('crear-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, exports.sacarSalas)(cliente, servidor);
        let idPartida = yield servidor.crearPartida(cliente.id, payload);
        let partida = yield servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida);
        funcionDeRepuesta({ partida });
    }));
});
exports.crearSala = crearSala;
const crearSalaVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('crear-sala-vip', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('socket.ts - crearSalaVIP');
        yield (0, exports.sacarSalas)(cliente, servidor);
        let idPartida = yield servidor.crearPartidaVIP(cliente.id, payload);
        let partida = yield servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida);
        funcionDeRepuesta({ partida });
    }));
});
exports.crearSalaVIP = crearSalaVIP;
const cerrarSala = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('cerrar-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('socket.ts - crearSalaVIP');
        cliente.to(payload.codigoSala).emit('salir-partida-jugador', {});
        yield (0, exports.sacarSalas)(cliente, servidor);
        servidor.eliminarPartida(payload.codigoSala);
        funcionDeRepuesta({ estatus: 'Ok' });
    }));
});
exports.cerrarSala = cerrarSala;
const actualizarSalaVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-sala-vip', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('socket.ts - crearSalaVIP');
        yield (0, exports.sacarSalas)(cliente, servidor);
        let idPartida = yield servidor.actualizarPartidaVIP(cliente.id, payload);
        let partida = yield servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida);
        funcionDeRepuesta({ partida });
    }));
});
exports.actualizarSalaVIP = actualizarSalaVIP;
const ingresarJugador = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('ingresar-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        let idSocketJugador = cliente.id;
        let idPartida = payload.idPartida;
        let nombreJugador = payload.nombre;
        let idJugador = payload.idJugador;
        let tablerosDisponibles = 4; //DEFAULT PARTIDAS FREE
        let partida = servidor.traerDatosPartida(idPartida);
        if (!partida) {
            funcionDeRepuesta({ estatus: false });
        }
        else {
            yield (0, exports.sacarSalas)(cliente, servidor);
            if (partida.jugadores.length >= 10) {
                //Si hay más de 10 jugadores, la sala la mandamos llena
                funcionDeRepuesta({ estatus: false });
            }
            else {
                let partidaActual = yield servidor.ingresarClientePartida(idSocketJugador, idPartida, nombreJugador, idJugador, tablerosDisponibles);
                cliente.join(idPartida);
                cliente.to(idPartida).emit('ingreso-jugador', { nombre: nombreJugador });
                cliente.to(idPartida).emit('actualizar-jugadores', { jugadores: partida.jugadores });
                partidaActual.partida.tablerosDisponibles = tablerosDisponibles;
                funcionDeRepuesta({
                    estatus: true,
                    partida: partida.toObject(),
                    tablerosSeleccionados: []
                });
            }
        }
    }));
});
exports.ingresarJugador = ingresarJugador;
const ingresarJugadorVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('ingresar-sala-VIP', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('ingresarJugadorVIP - ingresar-sala-VIP');
        let idSocketJugador = cliente.id;
        let idPartida = payload.idPartida;
        let nombreJugador = payload.nombre;
        let idJugador = payload.idJugador;
        let partida = servidor.traerDatosPartida(idPartida);
        try {
            yield (0, exports.sacarSalas)(cliente, servidor);
            let partidaDB = yield PartidaVip.findOne({ idPartida })
                .populate('inscritos.idJugador', 'nombre _id email tableros');
            const jugadorDB = yield Jugador.findById(idJugador);
            let inscrtoEnPartida = false;
            let tablerosDisponibles = 2;
            let tablerosRegistrados = [];
            let tablerosJugador = [];
            let tableros_Completos = [];
            //validamos que el jugador esté en los inscritos. 
            for (let i = 0; i < partidaDB.inscritos.length; i++) {
                if (partidaDB.inscritos[i].idJugador._id == idJugador) {
                    inscrtoEnPartida = true;
                    tablerosDisponibles = partidaDB.inscritos[i].tableros;
                    tablerosRegistrados = partidaDB.inscritos[i].tablerosRegistrados;
                    tableros_Completos = partidaDB.inscritos[i].idJugador.tableros.filter((tablero) => {
                        return tablerosRegistrados.includes(tablero._id);
                    });
                }
            }
            for (let h = 0; h < jugadorDB.tableros.length; h++) {
                jugadorDB.tableros[h].idTablero = jugadorDB.tableros[h]._id;
                tablerosJugador.push(jugadorDB.tableros[h]._id);
                delete jugadorDB.tableros[h]._id;
            }
            console.log('tableros_Completos');
            console.log(tableros_Completos);
            if (!partida) {
                if (!inscrtoEnPartida) { //Si no estás inscrito, pues bye
                    return funcionDeRepuesta({
                        estatus: false,
                        inscrito: false,
                        msg: 'No estas inscrito',
                        tablerosDisponibles: 0,
                        tablerosRegistrados: []
                    });
                }
                else {
                    return funcionDeRepuesta({
                        estatus: false,
                        inscrito: true,
                        msg: 'No esta activa la partida',
                        tablerosDisponibles: tablerosDisponibles,
                        tablerosRegistrados: tablerosRegistrados,
                        tablerosCompletos: jugadorDB.tableros
                    });
                }
            }
            else {
                console.log('idPartida VIP', idPartida);
                if (!inscrtoEnPartida) { //Si no estás inscrito, pues bye
                    return funcionDeRepuesta({
                        estatus: false,
                        inscrito: false,
                        msg: 'No estas inscrito',
                        tablerosRegistrados: []
                    });
                }
                else {
                    let partidaActual = yield servidor.ingresarClientePartida(idSocketJugador, idPartida, nombreJugador, idJugador, tablerosDisponibles);
                    cliente.join(idPartida);
                    partidaActual.partida.tablerosDisponibles = tablerosDisponibles;
                    //Desconexión de mismo idJugador 
                    let tableros = []; //Tableros del jugador
                    //Jugadores con mismo idJugador
                    let jugadorConectado = partidaActual.jugadorConectado;
                    console.log('Jugadores con mismo idJugador conectados ', jugadorConectado);
                    let tablerosTemp = [];
                    //Expulsamos a los sockets con el mismo idJugador
                    for (let con = 0; con < jugadorConectado.length; con++) {
                        let idSocketJugador_expulsar = jugadorConectado[con].idSocket;
                        tablerosTemp = jugadorConectado[con].tableros; //Aquí se guardan los tableros registrados por el jugador
                        let jugadoresExpulsado = yield servidor.sacarClientePartida(idSocketJugador_expulsar, idPartida);
                        console.log('jugadores expulsados ', jugadoresExpulsado);
                        console.log("Tabloeros antes de expulsar ", tablerosTemp);
                        //await servidor.sacarClienteDesconectadoPartida(idSocketJugador_expulsar, idPartida);
                        cliente.to(idSocketJugador_expulsar).emit('salir-partida-jugador', {});
                    }
                    let partidaAhora = yield servidor.traerDatosPartida(idPartida);
                    //De los tableros guardados que tenia, le cargamos al jugador los tableros
                    for (let con2 = 0; con2 < tablerosJugador.length; con2++) {
                        tableros = partidaAhora.agregarTableroJugador(idSocketJugador, tablerosJugador[con2]);
                    }
                    //console.log('Tableros seleccionados ', tableros);
                    //console.log('Tableros tablerosTemp ', tablerosTemp);
                    cliente.to(idPartida).emit('actualizar-jugadores', { jugadores: partidaAhora.jugadores });
                    return funcionDeRepuesta({
                        estatus: true,
                        inscrito: true,
                        partida: partida.toObject(),
                        tablerosSeleccionados: tableros,
                        tablerosRegistrados: tablerosRegistrados,
                        tablerosJugador: tablerosJugador,
                        tablerosCompletos: jugadorDB.tableros
                    });
                }
            }
        }
        catch (e) {
            console.log('socket.ts | ingresarJugadorVIP : ', e);
            return funcionDeRepuesta({
                estatus: false,
                inscrito: false,
                msg: 'Error, vuelve a intentar mas tarde.'
            });
        }
    }));
});
exports.ingresarJugadorVIP = ingresarJugadorVIP;
const actualizarTiempoJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-tiempo-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('actualizar-tiempo-juego', payload);
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                console.log('actualizar-tiempo-juego ok');
                partida.tiempoCarta = payload.tiempoJuego;
                funcionDeRepuesta({ tiempoJuego: payload.tiempoJuego });
                cliente.to(idPartida).emit('actualizar-tiempo-juego', { tiempoJuego: payload.tiempoJuego });
            }
            else {
                console.log('Error al cambiar actualizar-tiempo-juego');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.actualizarTiempoJuego = actualizarTiempoJuego;
const actualizarGananciaJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-ganancia-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('actualizar-ganancia-juego', payload);
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                console.log('actualizar-tiempo-juego ok');
                partida.gananciaVip = payload.ganancia;
                funcionDeRepuesta({ ganancia: payload.ganancia });
                cliente.to(idPartida).emit('actualizar-ganancia-juego', { ganancia: payload.ganancia });
            }
            else {
                console.log('Error al cambiar actualizar-ganancia-juego');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.actualizarGananciaJuego = actualizarGananciaJuego;
const actualizarNoPartidaVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('set-no-partida', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('set-no-partida', payload);
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            partida.tiradas = payload.noPartida;
            partida.tipoJuego = payload.tipoJuego;
            partida.tiempoCarta = payload.tiempoJuego;
            partida.gananciaVip = payload.gananciaVip;
            partida.totalTiradas = payload.totalJuegos;
            funcionDeRepuesta({
                noPartida: payload.noPartida,
                tipoJuego: payload.tipoJuego,
                tiempoJuego: payload.tiempoJuego,
                gananciaVip: payload.gananciaVip,
                totalJuegos: payload.totalJuegos
            });
            cliente.to(idPartida).emit('set-no-partida', {
                noPartida: payload.noPartida,
                tipoJuego: payload.tipoJuego,
                tiempoJuego: payload.tiempoJuego,
                gananciaVip: payload.gananciaVip,
                totalJuegos: payload.totalJuegos
            });
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoSala - Error');
        }
    }));
});
exports.actualizarNoPartidaVIP = actualizarNoPartidaVIP;
const actualizarHost = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-host-vip', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            partida.setHost(payload.host, 'Administrador', 'ABC');
            cliente.to(idPartida).emit('nuevo-host', { idHost: payload.host });
            funcionDeRepuesta({
                idSocketHost: payload.host
            });
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoSala - Error');
        }
    }));
});
exports.actualizarHost = actualizarHost;
const actualizarTipoSala = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-tipo-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                partida.tipoSala = payload.tipoSala;
                funcionDeRepuesta({ tipoSala: payload.tipoSala });
                cliente.to(idPartida).emit('actualizar-tipo-sala', { tipoSala: payload.tipoSala });
            }
            else {
                console.log('Error al cambiar actualizar-tipo-sala');
                console.log('Sockets');
                console.log(idSocketJugador);
                console.log(partida.idSocketHost);
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoSala - Error');
        }
    }));
});
exports.actualizarTipoSala = actualizarTipoSala;
const actualizarTipoJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-tipo-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('actualizar-tipo-juego', payload);
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                partida.tipoJuego = payload.tipoJuego;
                funcionDeRepuesta({ tipoJuego: payload.tipoJuego });
                cliente.to(idPartida).emit('actualizar-tipo-juego', { tipoJuego: payload.tipoJuego });
            }
            else {
                console.log('Error al cambiar actualizar-tipo-juego');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.actualizarTipoJuego = actualizarTipoJuego;
const actualizarTotalTiradas = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('actualizar-total-tiradas', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        console.log('actualizar-total-tiradas', payload);
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                partida.totalTiradas = payload.totalJuegos;
                funcionDeRepuesta({ totalJuegos: payload.totalJuegos });
                cliente.to(idPartida).emit('actualizar-total-tiradas', { totalTiradas: payload.totalJuegos });
            }
            else {
                console.log('Error al cambiar actualizar-total-tiradas');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.actualizarTotalTiradas = actualizarTotalTiradas;
const reiniciarPartida = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('reiniciar-partida', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            console.log('idSocketJugador', idSocketJugador);
            console.log('partida.idSocketHost', partida.idSocketHost);
            if (idSocketJugador == partida.idSocketHost) {
                console.log("Reiniciar todo");
                partida.reiniciarTodo();
                funcionDeRepuesta({ estatus: true, noPartida: 0 });
            }
            else {
                funcionDeRepuesta({ estatus: false });
                console.log('Error al cambiar reiniciar-partida');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.reiniciarPartida = reiniciarPartida;
const marcarInicioJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('iniciar-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            let monedasJuego = 5;
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            console.log('idSocketJugador', idSocketJugador);
            console.log('partida.idSocketHost', partida.idSocketHost);
            if (idSocketJugador == partida.idSocketHost) {
                console.log("Emitir inicio juego");
                partida.reiniciarCartas();
                let noPartida = 0;
                if (partida.marcarTirada()) {
                    noPartida = partida.tiradas;
                    //Descontar monedas a cada jugador  
                    let listaJugadores = partida.jugadores;
                    let tokenAdmin = '';
                    if (partida.nivelSala == 'free') {
                        for (let i = 0; i < listaJugadores.length; i++) {
                            try {
                                let jugadorDB = yield Jugador.findById(listaJugadores[i].idJugador);
                                jugadorDB.monedas = jugadorDB.monedas - monedasJuego;
                                partida.acumuladoMonedasTirada = partida.acumuladoMonedasTirada + monedasJuego;
                                console.log('jugadorDB', jugadorDB);
                                const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(listaJugadores[i].idJugador, jugadorDB, { new: true });
                                const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
                                console.log('idJugador', listaJugadores[i].idJugador);
                                console.log('token', token);
                                if (partida.idSocketHost == listaJugadores[i].idSocket) {
                                    tokenAdmin = token;
                                }
                                cliente.to(listaJugadores[i].idSocket).emit('actualizar-token', { token: token });
                            }
                            catch (err) {
                                console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas ');
                            }
                        }
                    }
                    cliente.to(idPartida).emit('iniciar-juego', { estatus: true, noPartida: noPartida });
                    funcionDeRepuesta({ estatus: true, noPartida: noPartida, token: tokenAdmin });
                }
                else {
                    funcionDeRepuesta({ estatus: false, noPartida: partida.tiradas });
                }
            }
            else {
                funcionDeRepuesta({ estatus: false });
                console.log('Error al cambiar iniciar-juego');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.marcarInicioJuego = marcarInicioJuego;
const marcarInicioJuegoVip = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('iniciar-juego-vip', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                console.log("Emitir inicio juego");
                partida.reiniciarCartas();
                let noPartida = 0;
                if (partida.marcarTirada()) {
                    noPartida = partida.tiradas;
                    //Descontar monedas a cada jugador  
                    let listaJugadores = partida.jugadores;
                    let tokenAdmin = '';
                    for (let i = 0; i < listaJugadores.length; i++) {
                        try {
                            let jugadorDB = yield Jugador.findById(listaJugadores[i].idJugador);
                            jugadorDB.monedas = jugadorDB.monedas - 1;
                            partida.acumuladoMonedasTirada = partida.acumuladoMonedasTirada + 1;
                            console.log('jugadorDB', jugadorDB);
                            const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(listaJugadores[i].idJugador, jugadorDB, { new: true });
                            const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
                            console.log('idJugador', listaJugadores[i].idJugador);
                            console.log('token', token);
                            if (partida.idSocketHost == listaJugadores[i].idSocket) {
                                tokenAdmin = token;
                            }
                            cliente.to(listaJugadores[i].idSocket).emit('actualizar-token', { token: token });
                        }
                        catch (err) {
                            console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas ');
                        }
                    }
                    cliente.to(idPartida).emit('iniciar-juego', { estatus: true, noPartida: noPartida });
                    funcionDeRepuesta({ estatus: true, noPartida: noPartida, token: tokenAdmin });
                }
                else {
                    funcionDeRepuesta({ estatus: false, noPartida: partida.tiradas });
                }
            }
            else {
                funcionDeRepuesta({ estatus: false });
                console.log('Error al cambiar iniciar-juego-vip');
            }
        }
        catch (_a) {
            console.error('socket.ts | actualizarTipoJuego - Error');
        }
    }));
});
exports.marcarInicioJuegoVip = marcarInicioJuegoVip;
const usarTableroJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('usar-tablero', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | usar-tablero - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (!partida) {
                console.log("usarTableroJuego | Partida inactiva");
                let partidaVip = yield PartidaVip.findOne({ idPartida: payload.idSala });
                if (!partidaVip) {
                    return funcionDeRepuesta({ estatus: false, tableros: [], msg: 'No esta la sala activa' });
                }
                else {
                    for (let i = 0; i < partidaVip.inscritos.length; i++) {
                        let inscrito = partidaVip.inscritos[i];
                        if (payload.idJugador == inscrito.idJugador) {
                            let tableroPreviamenteGuardado = false;
                            for (let j = 0; j < inscrito.tablerosRegistrados.length; j++) {
                                if (payload.idTablero == inscrito.tablerosRegistrados[j] + '') {
                                    tableroPreviamenteGuardado = true;
                                }
                            }
                            if (!tableroPreviamenteGuardado) {
                                console.log("usarTableroJuego | Tablero no guardado");
                                partidaVip.inscritos[i].tablerosRegistrados.push(payload.idTablero);
                                const partidaVipActualizada = yield PartidaVip.findOneAndUpdate({ idPartida: payload.idSala }, partidaVip, { new: true });
                                return funcionDeRepuesta({ estatus: true, tableros: partidaVip.inscritos[i].tablerosRegistrados });
                            }
                            else {
                                console.log("usarTableroJuego | Tablero si guardado");
                            }
                        }
                    }
                }
            }
            console.log("usarTableroJuego | Partida activa");
            let tableros = partida.agregarTableroJugador(idSocketJugador, payload.idTablero);
            return funcionDeRepuesta({ estatus: true, tableros });
        }
        catch (err) {
            console.log("usarTableroJuego | Excepción ");
            console.log(err);
            funcionDeRepuesta({ estatus: false, tableros: [], msg: 'Excepción en la partida' });
            console.error('socket.ts | desconectarPartida - Error');
        }
    }));
});
exports.usarTableroJuego = usarTableroJuego;
const retirarTableroJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('retirar-tablero', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | retirar-tablero - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (!partida) {
                console.log("usarTableroJuego | Partida inactiva");
                let partidaVip = yield PartidaVip.findOne({ idPartida: payload.idSala });
                if (!partidaVip) {
                    return funcionDeRepuesta({ estatus: false, tableros: [], msg: 'No esta la sala activa' });
                }
                else {
                    for (let i = 0; i < partidaVip.inscritos.length; i++) {
                        let inscrito = partidaVip.inscritos[i];
                        if (payload.idJugador == inscrito.idJugador) {
                            let tableroPreviamenteGuardado = false;
                            for (let j = 0; j < inscrito.tablerosRegistrados.length; j++) {
                                if (payload.idTablero == inscrito.tablerosRegistrados[j] + '') {
                                    tableroPreviamenteGuardado = true;
                                    partidaVip.inscritos[i].tablerosRegistrados.splice(j, 1);
                                }
                            }
                            if (tableroPreviamenteGuardado) {
                                console.log("usarTableroJuego | Tablero borrado");
                                const partidaVipActualizada = yield PartidaVip.findOneAndUpdate({ idPartida: payload.idSala }, partidaVip, { new: true });
                                return funcionDeRepuesta({ estatus: true, tableros: partidaVip.inscritos[i].tablerosRegistrados });
                            }
                            else {
                                console.log("usarTableroJuego | Tablero no guardado");
                            }
                        }
                    }
                }
            }
            let tableros = partida.retirarTableroJugador(idSocketJugador, payload.idTablero);
            funcionDeRepuesta({ estatus: true, tableros });
        }
        catch (_a) {
            funcionDeRepuesta({ estatus: false, tableros: [] });
            console.error('socket.ts | desconectarPartida - Error');
        }
    }));
});
exports.retirarTableroJuego = retirarTableroJuego;
const cambiarEstatusJugador = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('estatus-jugador', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | estatus-jugador - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let jugadores = partida.cambiarEstatusJugador(idSocketJugador, payload.estatusActualJugador);
            cliente.to(idPartida).emit('actualizar-jugadores', { jugadores: jugadores });
            funcionDeRepuesta({ estatus: true, estatusActualJugador: payload.estatusActualJugador, jugadores });
        }
        catch (_a) {
            funcionDeRepuesta({ estatus: false, jugadores: [] });
            console.error('socket.ts | cambiarEstatusJugador - Error');
        }
    }));
});
exports.cambiarEstatusJugador = cambiarEstatusJugador;
const expulsarJugador = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('expulsar-jugador', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | estatus-jugador - ok');
            let idSocketJugador_pide = cliente.id;
            let idSocketJugador_expulsar = payload.idSocketJugador;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador_pide == partida.idSocketHost) {
                let jugadores = partida.borrarJugador(idSocketJugador_expulsar);
                cliente.to(idPartida).emit('actualizar-jugadores', { jugadores: jugadores });
                cliente.to(idSocketJugador_expulsar).emit('salir-partida-jugador', {});
                funcionDeRepuesta({ estatus: true, jugadores });
            }
            else {
                funcionDeRepuesta({ estatus: false, jugadores: [] });
            }
        }
        catch (_a) {
            funcionDeRepuesta({ estatus: false, jugadores: [] });
            console.error('socket.ts | cambiarEstatusJugador - Error');
        }
    }));
});
exports.expulsarJugador = expulsarJugador;
const getJugadoresSala = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('get-jugadores-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | getJugadoresSala - ok');
            let idSocketJugador_pide = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let jugadores = partida.getJugadores();
            funcionDeRepuesta({ estatus: true, jugadores });
        }
        catch (_a) {
            console.error('socket.ts | getJugadoresSala - Error');
            funcionDeRepuesta({ estatus: false, jugadores: [] });
        }
    }));
});
exports.getJugadoresSala = getJugadoresSala;
const getInfoSalaVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('get-info-sala', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | getInfoSalaVIP - ok');
            let idSocketJugador_pide = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let gananciaVip = partida.gananciaVip;
            let ganadores = partida.ganadores;
            funcionDeRepuesta({ estatus: true, gananciaVip, ganadores });
        }
        catch (_a) {
            console.error('socket.ts | getGananciasJugador - Error');
            funcionDeRepuesta({ estatus: false, jugadores: [] });
        }
    }));
});
exports.getInfoSalaVIP = getInfoSalaVIP;
const enviarMensajeVIP = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('mensaje-vip', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | enviarMensajeVIP - ok');
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            cliente.to(idPartida).emit('mensaje-vip', { mensaje: payload.mensaje });
            funcionDeRepuesta({ estatus: true });
        }
        catch (_a) {
            console.error('socket.ts | enviarMensajeVIP - Error');
            funcionDeRepuesta({ estatus: false });
        }
    }));
});
exports.enviarMensajeVIP = enviarMensajeVIP;
const getGananciasJugador = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('get-ganancias-jugador', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | getGananciasJugador - ok');
            let idSocketJugador_pide = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let ganancias = partida.getGananciasJugador(idSocketJugador_pide);
            funcionDeRepuesta({ estatus: true, ganancias });
        }
        catch (_a) {
            console.error('socket.ts | getGananciasJugador - Error');
            funcionDeRepuesta({ estatus: false, jugadores: [] });
        }
    }));
});
exports.getGananciasJugador = getGananciasJugador;
const desconectarPartida = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('desconectar-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | desconectar-juego - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let jugadores = yield (0, exports.sacarSalas)(cliente, servidor);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost && partida.nivelSala == 'free') {
                if (partida.jugadores.length > 0) {
                    let nuevoHost = jugadores[0];
                    partida.idSocketHost = nuevoHost.idSocket;
                    cliente.to(idPartida).emit('nuevo-host', { idHost: nuevoHost.idSocket });
                }
                else {
                    console.log("desconectarPartida - Partida eliminada");
                }
            }
            cliente.to(idPartida).emit('actualizar-jugadores', { jugadores: jugadores });
            funcionDeRepuesta({ estatus: true });
        }
        catch (_a) {
            funcionDeRepuesta({ estatus: false });
            console.error('socket.ts | desconectarPartida - Error');
        }
    }));
});
exports.desconectarPartida = desconectarPartida;
const desconectarJugador = (cliente, servidor) => {
    (0, exports.sacarSalas)(cliente, servidor);
};
exports.desconectarJugador = desconectarJugador;
const desconectar = (cliente, servidor) => {
    cliente.on('disconnecting', () => {
        console.log('sockets.ts | desconectar - Juegos Existentes servidor: ', servidor.juegos);
        (0, exports.sacarSalas)(cliente, servidor);
    });
    cliente.on('disconnect', () => {
        console.log('sockets.ts | desconectar - Cliente desconectado - ' + cliente.id);
        (0, exports.sacarSalas)(cliente, servidor);
    });
};
exports.desconectar = desconectar;
const traerJuegosFree = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('traer-juegos-free', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | traer-juegos-free - ok');
            funcionDeRepuesta({ estatus: true, partidas: servidor.traerPartidasAlAzar() });
        }
        catch (_a) {
            console.error('socket.ts | traerJuegosFree - Error');
        }
    }));
});
exports.traerJuegosFree = traerJuegosFree;
const sacarCarta = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('sacar-carta', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | sacara-carta - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            if (idSocketJugador == partida.idSocketHost) {
                console.log("sockets.ts | sacara-carta - sacamosCarta");
                yield partida.sacarCarta(payload.idCarta);
                let ganadores = yield partida.validarTableros();
                cliente.to(idPartida).emit('sacar-carta', { idCarta: payload.idCarta });
                if (ganadores) {
                    return funcionDeRepuesta({ estatus: true, ganadores });
                }
                else {
                    return funcionDeRepuesta({ estatus: true });
                }
            }
            else {
                funcionDeRepuesta({ estatus: false });
                console.error('socket.ts | sacarCarta - Error');
            }
        }
        catch (_a) {
            console.error('socket.ts | sacarCarta - Error');
        }
    }));
});
exports.sacarCarta = sacarCarta;
const validarGanador = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('validar-ganador', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | validar-ganador - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            //validarGanador -- idJugadorSocket:any, idTablero: string, token: string
            console.log('validarGanador - Antes');
            //Aqui se valida el ganador y se incluye en el listado de ganadores;
            let ganador = yield partida.validarGanador(idSocketJugador, payload.idTablero, payload.token);
            console.log('validarGanador - Despues', ganador);
            if (ganador.respuesta) {
                console.log('Mandar ganador - OK');
                partida.ganadores;
                cliente.to(partida.idSocketHost).emit('mandar-ganador', { ganador: idSocketJugador, tablero: payload.idTablero });
                funcionDeRepuesta({ estatus: true });
            }
            else {
                console.log('Mandar ganador - False');
                funcionDeRepuesta({ estatus: false, mensaje: ganador.mensaje });
            }
        }
        catch (_a) {
            console.error('socket.ts | sacarCarta - Error');
        }
    }));
});
exports.validarGanador = validarGanador;
const terminarJuego = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('terminar-juego', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | terminar-juego - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let ganadores = partida.ganadores;
            let cartasSacadas = partida.cartasSacadas;
            cliente.to(idPartida).emit('fin-invitado', { ganadores: ganadores });
            console.log('terminarJuego | fin-invitado');
            console.log(ganadores);
            let listaJugadores = ganadores; //ganadores.filter( ganador => ganador.tirada == partida.tiradas);
            let tokenAdmin = '';
            let monedasRepartir = 0;
            try {
                monedasRepartir = partida.acumuladoMonedasTirada / listaJugadores.length;
                partida.acumuladoMonedasTirada = 0;
            }
            catch (_a) {
                console.log('Monedas repartidas división a 0');
            }
            for (let i = 0; i < listaJugadores.length; i++) {
                try {
                    let jugadorDB = yield Jugador.findById(listaJugadores[i].idJugador);
                    jugadorDB.monedas = jugadorDB.monedas + monedasRepartir;
                    const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(listaJugadores[i].idJugador, jugadorDB, { new: true });
                    const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
                    if (partida.idSocketHost == listaJugadores[i].idSocketJugador) {
                        tokenAdmin = token;
                    }
                    else {
                        cliente.to(listaJugadores[i].idSocketJugador).emit('actualizar-token', { token: token });
                    }
                }
                catch (err) {
                    console.log('sockets.ts - terminarJuego - Excepción al descontar monedas ');
                }
            }
            funcionDeRepuesta({
                estatus: true,
                ganadores: ganadores,
                tirada: partida.tiradas,
                token: tokenAdmin
            });
        }
        catch (_b) {
            funcionDeRepuesta({
                estatus: false
            });
            console.error('socket.ts | terminarJuego - Error');
        }
    }));
});
exports.terminarJuego = terminarJuego;
const traerTodasSalas = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('get-all-games', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            funcionDeRepuesta({
                estatus: true,
                partidas: servidor.getSalas()
            });
        }
        catch (_a) {
            funcionDeRepuesta({
                estatus: false,
            });
            console.error('socket.ts | traerTodasSalas - Error');
        }
    }));
});
exports.traerTodasSalas = traerTodasSalas;
const terminarPartida = (cliente, servidor) => __awaiter(void 0, void 0, void 0, function* () {
    cliente.on('terminar-partida', (payload, funcionDeRepuesta) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            console.log('sockets.ts | terminar-partida - ok');
            let idSocketJugador = cliente.id;
            let idPartida = yield (0, exports.getSalasCliente)(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            //Antes de reiniciar el juego, mandamos ganadores
            let ganadores = partida.ganadores;
            console.log('Se envían ganadores');
            cliente.to(idPartida).emit('enviar-ganadores', { ganadores: ganadores });
            console.log('Se reinician Ganadores');
            console.log('Se reinician cartas');
            //Reiniciamos
            partida.reiniciarGanadores();
            partida.reiniciarCartas();
            cliente.to(idPartida).emit('reiniciar-datos', {});
            let monedasRepartir = 0;
            let listaJugadores = ganadores;
            let tokenAdmin = '';
            try {
                monedasRepartir = partida.acumuladoMonedasTirada / listaJugadores.length;
                partida.acumuladoMonedasTirada = 0;
            }
            catch (_a) {
                console.log('Monedas repartidas división a 0');
            }
            for (let i = 0; i < listaJugadores.length; i++) {
                try {
                    let jugadorDB = yield Jugador.findById(listaJugadores[i].idJugador);
                    jugadorDB.monedas = jugadorDB.monedas + monedasRepartir;
                    const jugadorDBActualizado = yield Jugador.findByIdAndUpdate(listaJugadores[i].idJugador, jugadorDB, { new: true });
                    const token = yield generarJWT(jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas);
                    if (partida.idSocketHost == listaJugadores[i].idSocketJugador) {
                        tokenAdmin = token;
                    }
                    else {
                        cliente.to(listaJugadores[i].idSocketJugador).emit('actualizar-token', { token: token });
                    }
                }
                catch (err) {
                    console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas ');
                }
            }
            funcionDeRepuesta({
                estatus: true,
                ganadores: ganadores,
                token: tokenAdmin
            });
        }
        catch (_b) {
            funcionDeRepuesta({
                estatus: false,
            });
            console.error('socket.ts | terminarJuego - Error');
        }
    }));
});
exports.terminarPartida = terminarPartida;
