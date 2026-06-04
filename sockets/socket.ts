import { Socket } from 'socket.io'; 
import JugadorClass from '../classes/jugador'; 
import Server from '../classes/server';

const Jugador = require('../models/jugador.model'); 
const PartidaVip = require('../models/partidavip.model');
const { generarJWT } = require('../helpers/jwt'); 
var jwtDecode = require('jwt-decode');

/* FUNCIONES QUE USAN LOS SOCKETS */
export const getSalasCliente = async ( cliente: Socket ) => {
    try{  
        //Obtiene las salas en las que está el cliente
        let llavesCliente = Object.keys(cliente.rooms); 
        //let idSocketJugador = llavesCliente[0]; //idSocketJugador

        //Si hay mas de una llave en el objeto, son las salas en las que está inscrito
        if(llavesCliente.length > 1){
            console.log('sockets.ts | getSalasCliente - llavesCliente ', llavesCliente);
            for(let i = 1; i < llavesCliente.length; i++){
                let idRoom = llavesCliente[i];
                //Devolvemos la sala (En teoria solo debería tener una)
                return idRoom;
            } 
        }else{
            console.log('sockets.ts | getSalasCliente - No hay salas');
        }  
        return '';
    }catch{
        console.error('socket.ts | getSalasCliente - Error'); 
        return '';
    }
}
export const sacarSalas = async ( cliente: Socket, servidor: Server ) => {
    let jugadores: JugadorClass[] = [];
    try{  
        //Obtiene las salas en las que está el cliente
        let llavesCliente = Object.keys(cliente.rooms);
        
        let idSocketJugador = llavesCliente[0]; //idSocketJugador

        //Si hay mas de una llave en el objeto, son las salas en las que está inscrito
        if(llavesCliente.length > 1){
            console.log('sockets.ts | sacarSalas - llavesCliente ', llavesCliente);
            for(let i = 1; i < llavesCliente.length; i++){
                let idRoom = llavesCliente[i];
                //Sacamos el idSocketJugador de las salas

                cliente.leave(idRoom); // Lo sacamos de las salas en el socket
                jugadores = servidor.sacarClientePartida(idSocketJugador, idRoom); //Lo quitamos de la lista del juego
            } 
        }else{
            console.log('sockets.ts | sacarSalas - No hay salones a los que desconectar');
        }
        
    }catch{
        console.error('socket.ts | sacarSalas - Error');
        
    }
    return jugadores;
}

/* FUNCIONES DE LOS SOCKETS  */
export const crearSala = async ( cliente: Socket, servidor: Server ) => {
    cliente.on('crear-sala', async (payload: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre:string, idJugador:string }, funcionDeRepuesta) => {
        
        await sacarSalas(cliente,servidor); 
        let idPartida = await servidor.crearPartida(cliente.id, payload );
        let partida = await servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida); 
        funcionDeRepuesta({ partida }); 
    });
}
export const crearSalaVIP = async ( cliente: Socket, servidor: Server ) => {
    cliente.on('crear-sala-vip', async (payload: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre:string, idJugador:string, codigoSala: string }, funcionDeRepuesta) => {
        console.log('socket.ts - crearSalaVIP');
        await sacarSalas(cliente,servidor); 
        let idPartida = await servidor.crearPartidaVIP(cliente.id, payload );
        let partida = await servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida); 
        funcionDeRepuesta({ partida }); 
    });
}
export const cerrarSala = async ( cliente: Socket, servidor: Server ) => {
    cliente.on('cerrar-sala', async (payload: { codigoSala: string }, funcionDeRepuesta) => {
        console.log('socket.ts - crearSalaVIP'); 

        cliente.to( payload.codigoSala ).emit('salir-partida-jugador',{ });

        await sacarSalas(cliente,servidor); 
        servidor.eliminarPartida( payload.codigoSala );

        funcionDeRepuesta({ estatus: 'Ok' }); 
    });
}
 
export const actualizarSalaVIP = async ( cliente: Socket, servidor: Server ) => {
    cliente.on('actualizar-sala-vip', async (payload: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre:string, idJugador:string, codigoSala: string }, funcionDeRepuesta) => {
        console.log('socket.ts - crearSalaVIP');
        await sacarSalas(cliente,servidor); 
        let idPartida = await servidor.actualizarPartidaVIP(cliente.id, payload );
        let partida = await servidor.traerDatosPartida(idPartida);
        cliente.join(idPartida); 
        funcionDeRepuesta({ partida }); 
    });
}
export const ingresarJugador  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('ingresar-sala', async (payload: { idPartida: string, nombre: string, idJugador: string }, funcionDeRepuesta) => {
        
        let idSocketJugador = cliente.id;
        let idPartida = payload.idPartida;
        let nombreJugador = payload.nombre;
        let idJugador = payload.idJugador;
        let tablerosDisponibles = 4; //DEFAULT PARTIDAS FREE

        let partida = servidor.traerDatosPartida(idPartida);

        if(!partida){
            funcionDeRepuesta({ estatus:false });
        }else{
            await sacarSalas(cliente,servidor);  
            if(partida.jugadores.length >= 10){
                //Si hay más de 10 jugadores, la sala la mandamos llena
                funcionDeRepuesta({ estatus:false });
            }else{ 
                let partidaActual: any = await servidor.ingresarClientePartida(idSocketJugador, idPartida, nombreJugador, idJugador, tablerosDisponibles); 
                cliente.join( idPartida ); 
                cliente.to(idPartida).emit('ingreso-jugador',{ nombre: nombreJugador });
                cliente.to(idPartida).emit('actualizar-jugadores',{ jugadores: partida.jugadores });
                partidaActual.partida.tablerosDisponibles = tablerosDisponibles;
                
                  
                funcionDeRepuesta({ 
                    estatus:true , 
                    partida: partida.toObject(), 
                    tablerosSeleccionados: [] 
                }); 
            }
        }

       
    });
}

export const ingresarJugadorVIP  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('ingresar-sala-VIP', async (payload: { idPartida: string, nombre: string, idJugador: string }, funcionDeRepuesta) => {
        
        console.log('ingresarJugadorVIP - ingresar-sala-VIP');

        let idSocketJugador = cliente.id;
        let idPartida = payload.idPartida;
        let nombreJugador = payload.nombre;
        let idJugador = payload.idJugador;

        let partida = servidor.traerDatosPartida(idPartida);

        try{ 
            await sacarSalas(cliente,servidor);  

            let partidaDB = await PartidaVip.findOne({ idPartida })
                .populate('inscritos.idJugador','nombre _id email tableros');

            const jugadorDB = await Jugador.findById( idJugador );
 
            let inscrtoEnPartida = false;
            let tablerosDisponibles = 2;
            let tablerosRegistrados: string[] = []; 
            let tablerosJugador = [];
            let tableros_Completos = [];

            //validamos que el jugador esté en los inscritos. 
            for(let i = 0; i < partidaDB.inscritos.length ; i++){
                if( partidaDB.inscritos[i].idJugador._id == idJugador ) {
                    inscrtoEnPartida = true;
                    tablerosDisponibles = partidaDB.inscritos[i].tableros; 
                    tablerosRegistrados = partidaDB.inscritos[i].tablerosRegistrados;
                    tableros_Completos = partidaDB.inscritos[i].idJugador.tableros.filter( (tablero: any) => {
                        return tablerosRegistrados.includes(tablero._id)
                    }); 
                }
            }
            for(let h = 0; h < jugadorDB.tableros.length ;h++){
                jugadorDB.tableros[h].idTablero = jugadorDB.tableros[h]._id;
                tablerosJugador.push(jugadorDB.tableros[h]._id);
                delete jugadorDB.tableros[h]._id;
            }
            console.log('tableros_Completos');
            console.log(tableros_Completos);

            if(!partida){
                if(!inscrtoEnPartida){ //Si no estás inscrito, pues bye
                    return funcionDeRepuesta({ 
                        estatus:false, 
                        inscrito: false,
                        msg: 'No estas inscrito',
                        tablerosDisponibles: 0,
                        tablerosRegistrados: []
                    });
                }else{
                    return funcionDeRepuesta({ 
                        estatus:false, 
                        inscrito: true,
                        msg: 'No esta activa la partida',
                        tablerosDisponibles: tablerosDisponibles , 
                        tablerosRegistrados: tablerosRegistrados,
                        tablerosCompletos: jugadorDB.tableros
                    }); 
                } 
            }else{

                console.log('idPartida VIP', idPartida); 

                    if(!inscrtoEnPartida){ //Si no estás inscrito, pues bye
                        return funcionDeRepuesta({ 
                            estatus: false, 
                            inscrito: false,
                            msg: 'No estas inscrito',
                            tablerosRegistrados: []
                        });
                    }else{
                        let partidaActual: any = await servidor.ingresarClientePartida(idSocketJugador, idPartida, nombreJugador, idJugador, tablerosDisponibles);
                        cliente.join( idPartida );  
                        partidaActual.partida.tablerosDisponibles = tablerosDisponibles; 

                        //Desconexión de mismo idJugador 
                        let tableros: any[] = []; //Tableros del jugador
                        //Jugadores con mismo idJugador
                        let jugadorConectado = partidaActual.jugadorConectado;
                        console.log('Jugadores con mismo idJugador conectados ',jugadorConectado);
                        let tablerosTemp: string[] = [];
                        //Expulsamos a los sockets con el mismo idJugador
                        for(let con = 0; con < jugadorConectado.length ; con++){
                            let idSocketJugador_expulsar    = jugadorConectado[con].idSocket; 
                            tablerosTemp                    = jugadorConectado[con].tableros; //Aquí se guardan los tableros registrados por el jugador

                            let jugadoresExpulsado = await servidor.sacarClientePartida(idSocketJugador_expulsar, idPartida);
                            console.log('jugadores expulsados ',jugadoresExpulsado);
                            console.log("Tabloeros antes de expulsar ", tablerosTemp);
                            //await servidor.sacarClienteDesconectadoPartida(idSocketJugador_expulsar, idPartida);
    
                            cliente.to(idSocketJugador_expulsar).emit('salir-partida-jugador',{ });
                        }
                        let partidaAhora = await servidor.traerDatosPartida(idPartida);
                        //De los tableros guardados que tenia, le cargamos al jugador los tableros
                        for( let con2 = 0 ; con2 < tablerosJugador.length ; con2++ ){
                            tableros = partidaAhora.agregarTableroJugador(idSocketJugador, tablerosJugador[con2] );
                        } 
                        //console.log('Tableros seleccionados ', tableros);
                        //console.log('Tableros tablerosTemp ', tablerosTemp);
                        
                        cliente.to(idPartida).emit('actualizar-jugadores',{ jugadores: partidaAhora.jugadores });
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
        }catch(e){
            console.log('socket.ts | ingresarJugadorVIP : ', e);
            return funcionDeRepuesta({ 
                estatus:false, 
                inscrito: false,
                msg: 'Error, vuelve a intentar mas tarde.' 
            }); 
        } 
    });
}

export const actualizarTiempoJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-tiempo-juego', async (payload: { tiempoJuego: string }, funcionDeRepuesta) => { 
        console.log('actualizar-tiempo-juego', payload);
        try{  
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){
                console.log('actualizar-tiempo-juego ok');
                partida.tiempoCarta = payload.tiempoJuego;

                funcionDeRepuesta({ tiempoJuego: payload.tiempoJuego }); 

                cliente.to(idPartida).emit('actualizar-tiempo-juego',{ tiempoJuego: payload.tiempoJuego });
            } else {
                console.log('Error al cambiar actualizar-tiempo-juego');
            }  
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error');
            
        }
    });
}

export const actualizarGananciaJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-ganancia-juego', async (payload: { ganancia: number }, funcionDeRepuesta) => { 
        console.log('actualizar-ganancia-juego', payload);
        try{  
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){
                console.log('actualizar-tiempo-juego ok');
                partida.gananciaVip = payload.ganancia;

                funcionDeRepuesta({ ganancia: payload.ganancia }); 

                cliente.to(idPartida).emit('actualizar-ganancia-juego',{ ganancia: payload.ganancia });
            } else {
                console.log('Error al cambiar actualizar-ganancia-juego');
            }  
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error');
            
        }
    });
} 

export const actualizarNoPartidaVIP = async ( cliente: Socket, servidor: Server ) => {
    cliente.on('set-no-partida', async (payload: { noPartida: number, tipoJuego: string, tiempoJuego: string, gananciaVip: number, totalJuegos: string }, funcionDeRepuesta) => {
        console.log('set-no-partida', payload);
        try{  
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
 
                partida.tiradas     = payload.noPartida;
                partida.tipoJuego    = payload.tipoJuego;
                partida.tiempoCarta = payload.tiempoJuego;
                partida.gananciaVip = payload.gananciaVip; 
                partida.totalTiradas = payload.totalJuegos; 

                funcionDeRepuesta({ 
                    noPartida:      payload.noPartida,
                    tipoJuego:      payload.tipoJuego,
                    tiempoJuego:    payload.tiempoJuego,
                    gananciaVip:    payload.gananciaVip ,
                    totalJuegos:    payload.totalJuegos 
                }); 

                cliente.to(idPartida).emit('set-no-partida',{ 
                    noPartida:      payload.noPartida,
                    tipoJuego:      payload.tipoJuego,
                    tiempoJuego:    payload.tiempoJuego,
                    gananciaVip:    payload.gananciaVip,
                    totalJuegos:    payload.totalJuegos 
                }); 
        }catch{
            console.error('socket.ts | actualizarTipoSala - Error');
            
        }
    });
}

export const actualizarHost  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-host-vip', async (payload: { host: string }, funcionDeRepuesta) => { 
        try{  
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            partida.setHost( payload.host, 'Administrador','ABC' ); 
            cliente.to(idPartida).emit('nuevo-host',{ idHost: payload.host }); 
            funcionDeRepuesta({ 
                idSocketHost: payload.host
            });
        }catch{
            console.error('socket.ts | actualizarTipoSala - Error');
            
        }
    });
}
export const actualizarTipoSala  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-tipo-sala', async (payload: { tipoSala: string }, funcionDeRepuesta) => { 
        try{  
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){
                partida.tipoSala = payload.tipoSala;

                funcionDeRepuesta({ tipoSala: payload.tipoSala }); 

                cliente.to(idPartida).emit('actualizar-tipo-sala',{ tipoSala: payload.tipoSala });
            }else{
                console.log('Error al cambiar actualizar-tipo-sala');
                console.log('Sockets');

                console.log(idSocketJugador);
                console.log(partida.idSocketHost);
            }  
        }catch{
            console.error('socket.ts | actualizarTipoSala - Error');
            
        }
    });
}

export const actualizarTipoJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-tipo-juego', async (payload: { tipoJuego: string }, funcionDeRepuesta) => { 
        console.log('actualizar-tipo-juego', payload);
        try{   
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){
                partida.tipoJuego = payload.tipoJuego;

                funcionDeRepuesta({ tipoJuego: payload.tipoJuego }); 

                cliente.to(idPartida).emit('actualizar-tipo-juego',{ tipoJuego: payload.tipoJuego });
            }else{
                console.log('Error al cambiar actualizar-tipo-juego');
            }  
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error'); 
        }
    });
}
export const actualizarTotalTiradas  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('actualizar-total-tiradas', async (payload: { totalJuegos: string }, funcionDeRepuesta) => { 
        console.log('actualizar-total-tiradas', payload);
        try{   
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){
                partida.totalTiradas = payload.totalJuegos;

                funcionDeRepuesta({ totalJuegos: payload.totalJuegos }); 

                cliente.to(idPartida).emit('actualizar-total-tiradas',{ totalTiradas: payload.totalJuegos });
            }else{
                console.log('Error al cambiar actualizar-total-tiradas');
            }  
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error'); 
        }
    });
} 

export const reiniciarPartida  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('reiniciar-partida', async (payload: {  }, funcionDeRepuesta) => { 
        try{   
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            console.log('idSocketJugador',idSocketJugador);
            console.log('partida.idSocketHost',partida.idSocketHost);

            if(idSocketJugador == partida.idSocketHost){ 
                console.log("Reiniciar todo"); 
                partida.reiniciarTodo(); 
                funcionDeRepuesta({ estatus: true, noPartida:0 }); 
                
            }else{
                funcionDeRepuesta({ estatus: false }); 
                console.log('Error al cambiar reiniciar-partida');
            }
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error'); 
        }
    });
}
export const marcarInicioJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('iniciar-juego', async (payload: {  }, funcionDeRepuesta) => { 
        try{   
            let monedasJuego = 5;
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            console.log('idSocketJugador',idSocketJugador);
            console.log('partida.idSocketHost',partida.idSocketHost);
            if(idSocketJugador == partida.idSocketHost){ 
                console.log("Emitir inicio juego");
                partida.reiniciarCartas();
                let noPartida = 0;
                if(partida.marcarTirada()){
                    noPartida = partida.tiradas;
                    //Descontar monedas a cada jugador  
                    let listaJugadores: JugadorClass[] = partida.jugadores ;
                      
                    let tokenAdmin = '';
                    
                    if( partida.nivelSala == 'free' ){ 
                        for(let i = 0; i < listaJugadores.length; i++){
                            try{  
                                let jugadorDB = await Jugador.findById( listaJugadores[i].idJugador );
                                jugadorDB.monedas = jugadorDB.monedas - monedasJuego;
                                partida.acumuladoMonedasTirada = partida.acumuladoMonedasTirada + monedasJuego;
                                
                                console.log('jugadorDB',jugadorDB);
                                const jugadorDBActualizado = await Jugador.findByIdAndUpdate( listaJugadores[i].idJugador, jugadorDB, { new: true } ); 
                                const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 
    
                                console.log('idJugador',listaJugadores[i].idJugador);
                                console.log('token',token);

                                if( partida.idSocketHost == listaJugadores[i].idSocket ){
                                    tokenAdmin = token;
                                }
                                cliente.to( listaJugadores[i].idSocket ).emit('actualizar-token',{ token:token });

                            }catch( err ){
                                console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas '); 
                            }
                        }
                    }

                    cliente.to(idPartida).emit('iniciar-juego',{ estatus: true, noPartida: noPartida });

                    funcionDeRepuesta({ estatus: true, noPartida:noPartida, token: tokenAdmin }); 
                }else{
                    funcionDeRepuesta({ estatus: false, noPartida:partida.tiradas });
                }

                
            }else{
                funcionDeRepuesta({ estatus: false }); 
                console.log('Error al cambiar iniciar-juego');
            }
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error'); 
        }
    });
}
export const marcarInicioJuegoVip  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('iniciar-juego-vip', async (payload: {  }, funcionDeRepuesta) => { 
        try{   
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){ 
                console.log("Emitir inicio juego");
                partida.reiniciarCartas();
                let noPartida = 0;
                if(partida.marcarTirada()){
                    noPartida = partida.tiradas;
                    //Descontar monedas a cada jugador  
                    let listaJugadores: JugadorClass[] = partida.jugadores ;
                      
                    let tokenAdmin = '';
                        
                    for(let i = 0; i < listaJugadores.length; i++){
                        try{  
                            let jugadorDB = await Jugador.findById( listaJugadores[i].idJugador );
                            jugadorDB.monedas = jugadorDB.monedas - 1;
                            partida.acumuladoMonedasTirada = partida.acumuladoMonedasTirada + 1;
                            
                            console.log('jugadorDB',jugadorDB);
                            const jugadorDBActualizado = await Jugador.findByIdAndUpdate( listaJugadores[i].idJugador, jugadorDB, { new: true } ); 
                            const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 
 
                            console.log('idJugador',listaJugadores[i].idJugador);
                            console.log('token',token);

                            if( partida.idSocketHost == listaJugadores[i].idSocket ){
                                tokenAdmin = token;
                            }
                            cliente.to( listaJugadores[i].idSocket ).emit('actualizar-token',{ token:token });

                        }catch( err ){
                            console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas '); 
                        }
                    }


                    cliente.to(idPartida).emit('iniciar-juego',{ estatus: true, noPartida: noPartida });

                    funcionDeRepuesta({ estatus: true, noPartida:noPartida, token: tokenAdmin }); 
                }else{
                    funcionDeRepuesta({ estatus: false, noPartida:partida.tiradas });
                }

                
            }else{
                funcionDeRepuesta({ estatus: false }); 
                console.log('Error al cambiar iniciar-juego-vip');
            }
        }catch{
            console.error('socket.ts | actualizarTipoJuego - Error'); 
        }
    });
}

export const usarTableroJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('usar-tablero', async (payload: { idTablero: string, idSala: string, idJugador: string }, funcionDeRepuesta) => { 
        try{
            console.log('sockets.ts | usar-tablero - ok' );
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente); 
            let partida = servidor.traerDatosPartida(idPartida); 
            
            if(!partida){
                console.log("usarTableroJuego | Partida inactiva");
               let partidaVip = await PartidaVip.findOne({ idPartida: payload.idSala });
               if(!partidaVip){
                    return funcionDeRepuesta({ estatus: false, tableros: [], msg: 'No esta la sala activa' }); 
               }else{
                   for(let i = 0; i < partidaVip.inscritos.length ; i++){
                        let inscrito = partidaVip.inscritos[i];
                        if( payload.idJugador == inscrito.idJugador ){
                            let tableroPreviamenteGuardado = false;
                            for(let j = 0; j < inscrito.tablerosRegistrados.length ; j++){
                                if(payload.idTablero == inscrito.tablerosRegistrados[j]+''){
                                    tableroPreviamenteGuardado = true;
                                }
                            }
                            if(!tableroPreviamenteGuardado){
                                console.log("usarTableroJuego | Tablero no guardado");
                                partidaVip.inscritos[i].tablerosRegistrados.push( payload.idTablero );
 
                                const partidaVipActualizada = await PartidaVip.findOneAndUpdate({ idPartida: payload.idSala }, partidaVip, { new: true } );

                                return funcionDeRepuesta({ estatus: true, tableros: partidaVip.inscritos[i].tablerosRegistrados }); 
                            }else{
                                console.log("usarTableroJuego | Tablero si guardado");
                            }
                        }
                   }
                 
               }
            } 
            
            console.log("usarTableroJuego | Partida activa");
            let tableros = partida.agregarTableroJugador(idSocketJugador, payload.idTablero ); 

            return funcionDeRepuesta({ estatus: true, tableros }); 
        }catch(err){
            console.log("usarTableroJuego | Excepción ");
            console.log(err);
            funcionDeRepuesta({ estatus: false, tableros: [],  msg: 'Excepción en la partida' }); 
            console.error('socket.ts | desconectarPartida - Error'); 
        }
    });
}
export const retirarTableroJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('retirar-tablero', async (payload: { idTablero: string, idSala: string, idJugador: string }, funcionDeRepuesta) => { 
        try{
            console.log('sockets.ts | retirar-tablero - ok' ); 
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida); 
            
            if(!partida){
                console.log("usarTableroJuego | Partida inactiva");
               let partidaVip = await PartidaVip.findOne({ idPartida: payload.idSala });
               if(!partidaVip){
                    return funcionDeRepuesta({ estatus: false, tableros: [], msg: 'No esta la sala activa' }); 
               }else{
                   for(let i = 0; i < partidaVip.inscritos.length ; i++){
                        let inscrito = partidaVip.inscritos[i];
                        if( payload.idJugador == inscrito.idJugador ){
                            let tableroPreviamenteGuardado = false;
                            for(let j = 0; j < inscrito.tablerosRegistrados.length ; j++){
                                if(payload.idTablero == inscrito.tablerosRegistrados[j]+''){
                                    tableroPreviamenteGuardado = true;
                                    partidaVip.inscritos[i].tablerosRegistrados.splice(j, 1);
                                }
                            }
                            if(tableroPreviamenteGuardado){
                                console.log("usarTableroJuego | Tablero borrado"); 
                                const partidaVipActualizada = await PartidaVip.findOneAndUpdate({ idPartida: payload.idSala }, partidaVip, { new: true } );

                                return funcionDeRepuesta({ estatus: true, tableros: partidaVip.inscritos[i].tablerosRegistrados }); 
                            }else{
                                console.log("usarTableroJuego | Tablero no guardado");
                            }
                        }
                   }
                 
               }
            } 
            let tableros = partida.retirarTableroJugador(idSocketJugador, payload.idTablero ); 
            
            funcionDeRepuesta({ estatus: true, tableros }); 
        }catch{
            funcionDeRepuesta({ estatus: false, tableros: [] }); 
            console.error('socket.ts | desconectarPartida - Error');  
        }
    });
}
export const cambiarEstatusJugador  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('estatus-jugador', async (payload: { estatusActualJugador: string }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | estatus-jugador - ok' );
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida); 
            let jugadores = partida.cambiarEstatusJugador(idSocketJugador, payload.estatusActualJugador ); 
            cliente.to(idPartida).emit('actualizar-jugadores',{ jugadores: jugadores });

            funcionDeRepuesta({ estatus: true, estatusActualJugador:payload.estatusActualJugador, jugadores }); 
        }catch{
            funcionDeRepuesta({ estatus: false, jugadores: [] }); 
            console.error('socket.ts | cambiarEstatusJugador - Error'); 
        }
    });
}
export const expulsarJugador  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('expulsar-jugador', async (payload: { idSocketJugador: string }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | estatus-jugador - ok' );
            let idSocketJugador_pide = cliente.id;
            let idSocketJugador_expulsar = payload.idSocketJugador;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);  
            if(idSocketJugador_pide == partida.idSocketHost){ 

                let jugadores = partida.borrarJugador(idSocketJugador_expulsar); 
                cliente.to(idPartida).emit('actualizar-jugadores',{ jugadores: jugadores });
                cliente.to(idSocketJugador_expulsar).emit('salir-partida-jugador',{ });

                funcionDeRepuesta({ estatus: true,  jugadores });

            } else{ 

                funcionDeRepuesta({ estatus: false, jugadores: [] }); 
            }
        }catch{
            funcionDeRepuesta({ estatus: false, jugadores: [] }); 
            console.error('socket.ts | cambiarEstatusJugador - Error'); 
        }
    });
}

export const getJugadoresSala  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('get-jugadores-sala', async (payload: {  }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | getJugadoresSala - ok' );
            let idSocketJugador_pide = cliente.id; 
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);   

            let jugadores = partida.getJugadores();  

            funcionDeRepuesta({ estatus: true,  jugadores }); 
        }catch{
            console.error('socket.ts | getJugadoresSala - Error'); 
            funcionDeRepuesta({ estatus: false, jugadores: [] }); 
        }
    });
}

export const getInfoSalaVIP  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('get-info-sala', async (payload: {  }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | getInfoSalaVIP - ok' );
            let idSocketJugador_pide = cliente.id; 
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);   

            let gananciaVip = partida.gananciaVip;  
            let ganadores = partida.ganadores;  

            funcionDeRepuesta({ estatus: true,  gananciaVip, ganadores }); 
        }catch{
            console.error('socket.ts | getGananciasJugador - Error'); 
            funcionDeRepuesta({ estatus: false, jugadores: [] }); 
        }
    });
}
export const enviarMensajeVIP  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('mensaje-vip', async (payload: { mensaje: string  }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | enviarMensajeVIP - ok' ); 
            let idPartida = await getSalasCliente(cliente);
            cliente.to(idPartida).emit('mensaje-vip',{ mensaje: payload.mensaje }); 

            funcionDeRepuesta({ estatus: true }); 
        }catch{
            console.error('socket.ts | enviarMensajeVIP - Error'); 
            funcionDeRepuesta({ estatus: false }); 
        }
    });
}


export const getGananciasJugador  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('get-ganancias-jugador', async (payload: {  }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | getGananciasJugador - ok' );
            let idSocketJugador_pide = cliente.id; 
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);   

            let ganancias = partida.getGananciasJugador(idSocketJugador_pide);  

            funcionDeRepuesta({ estatus: true,  ganancias }); 
        }catch{
            console.error('socket.ts | getGananciasJugador - Error'); 
            funcionDeRepuesta({ estatus: false, jugadores: [] }); 
        }
    });
}

export const desconectarPartida  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('desconectar-juego', async (payload: { tipoSala: string }, funcionDeRepuesta) => { 
        try{  
            console.log('sockets.ts | desconectar-juego - ok' );
            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let jugadores = await sacarSalas(cliente, servidor);
            let partida = servidor.traerDatosPartida(idPartida);  

            if(idSocketJugador == partida.idSocketHost && partida.nivelSala == 'free'){
                if(partida.jugadores.length > 0 ){
                    let nuevoHost = jugadores[0];
                    partida.idSocketHost = nuevoHost.idSocket;
                    cliente.to(idPartida).emit('nuevo-host',{ idHost: nuevoHost.idSocket }); 
                }else{
                    console.log("desconectarPartida - Partida eliminada");
                }
            } 
            cliente.to(idPartida).emit('actualizar-jugadores',{ jugadores: jugadores }); 
            funcionDeRepuesta({ estatus: true }); 
        }catch{
            funcionDeRepuesta({ estatus: false }); 
            console.error('socket.ts | desconectarPartida - Error'); 
        }
    });
}
export const desconectarJugador = ( cliente: Socket, servidor: Server ) => {
    sacarSalas(cliente, servidor);
}

export const desconectar = ( cliente: Socket, servidor: Server ) => {
 
    cliente.on('disconnecting', () => { 
        console.log('sockets.ts | desconectar - Juegos Existentes servidor: ', servidor.juegos );
        sacarSalas(cliente, servidor);
    });
    cliente.on('disconnect', () => { 
        console.log('sockets.ts | desconectar - Cliente desconectado - ' + cliente.id ); 
        sacarSalas(cliente, servidor); 
    });

} 
 
export const traerJuegosFree  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('traer-juegos-free', async (payload: {  }, funcionDeRepuesta) => { 
        try{     
            console.log( 'sockets.ts | traer-juegos-free - ok' );
            funcionDeRepuesta({ estatus: true, partidas: servidor.traerPartidasAlAzar() });  
        }catch{
            console.error( 'socket.ts | traerJuegosFree - Error' ); 
        }
    });
}
export const sacarCarta  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('sacar-carta', async (payload: { idCarta:string  }, funcionDeRepuesta) => {  
        try{   
            console.log( 'sockets.ts | sacara-carta - ok' );

            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);

            if(idSocketJugador == partida.idSocketHost){ 
                console.log("sockets.ts | sacara-carta - sacamosCarta");

                await partida.sacarCarta( payload.idCarta );
                let ganadores = await partida.validarTableros(); 

                cliente.to(idPartida).emit('sacar-carta',{ idCarta: payload.idCarta }); 
                if(ganadores){
                    return funcionDeRepuesta({ estatus: true, ganadores });  
                }else{
                    return funcionDeRepuesta({ estatus: true });  
                }
            }else{
                funcionDeRepuesta({ estatus: false }); 
                console.error( 'socket.ts | sacarCarta - Error' ); 
            }  
        }catch{
            console.error('socket.ts | sacarCarta - Error'); 
        }
    });
}
export const validarGanador= async ( cliente: Socket, servidor: Server) => { 
    cliente.on('validar-ganador', async (payload: { idTablero: string, token: string }, funcionDeRepuesta) => { 
        try{   
            console.log( 'sockets.ts | validar-ganador - ok' );

            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            //validarGanador -- idJugadorSocket:any, idTablero: string, token: string
            console.log('validarGanador - Antes');
            //Aqui se valida el ganador y se incluye en el listado de ganadores;
            let ganador = await partida.validarGanador( idSocketJugador, payload.idTablero, payload.token ); 
            console.log('validarGanador - Despues' , ganador);

            if( ganador.respuesta ){
                console.log('Mandar ganador - OK'); 

                partida.ganadores
                cliente.to( partida.idSocketHost ).emit('mandar-ganador',{ ganador: idSocketJugador, tablero: payload.idTablero  });
                
                funcionDeRepuesta({ estatus: true }); 
            }else{
                console.log('Mandar ganador - False');
                funcionDeRepuesta({ estatus: false, mensaje: ganador.mensaje }); 
            }
        }catch{
            console.error('socket.ts | sacarCarta - Error'); 
        }
    }); 
} 
export const terminarJuego  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('terminar-juego', async (payload: { }, funcionDeRepuesta) => {
        try {
            console.log( 'sockets.ts | terminar-juego - ok' );

            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida);
            let ganadores = partida.ganadores; 
            let cartasSacadas = partida.cartasSacadas;

            cliente.to( idPartida ).emit('fin-invitado',{ ganadores: ganadores  });
            console.log('terminarJuego | fin-invitado');
            console.log(ganadores);

            let listaJugadores = ganadores; //ganadores.filter( ganador => ganador.tirada == partida.tiradas);
            let tokenAdmin = '';    

            let monedasRepartir = 0;
            try{
                monedasRepartir = partida.acumuladoMonedasTirada / listaJugadores.length;
                partida.acumuladoMonedasTirada = 0;
            }catch{
                console.log('Monedas repartidas división a 0');
            } 
            for(let i = 0; i < listaJugadores.length; i++){
                try{  
                    let jugadorDB = await Jugador.findById( listaJugadores[i].idJugador );
                    jugadorDB.monedas = jugadorDB.monedas + monedasRepartir; 
                     
                    const jugadorDBActualizado = await Jugador.findByIdAndUpdate( listaJugadores[i].idJugador, jugadorDB, { new: true } ); 
                    const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 

                    if( partida.idSocketHost == listaJugadores[i].idSocketJugador ){
                        tokenAdmin = token;
                    }else{
                        cliente.to( listaJugadores[i].idSocketJugador ).emit('actualizar-token',{ token:token });
                    }

                }catch( err ){
                    console.log('sockets.ts - terminarJuego - Excepción al descontar monedas '); 
                }
            }

            funcionDeRepuesta({
                estatus: true,
                ganadores: ganadores,
                tirada: partida.tiradas,
                token: tokenAdmin
            });

        }catch{
            funcionDeRepuesta({
                estatus: false
            });
            console.error('socket.ts | terminarJuego - Error'); 
        }
    });
}

export const traerTodasSalas = async ( cliente: Socket, servidor: Server) => {
    cliente.on('get-all-games', async (payload: { }, funcionDeRepuesta) => {  
        try {  
            funcionDeRepuesta({
                estatus: true, 
                partidas: servidor.getSalas()
            }); 

        }catch{
            funcionDeRepuesta({
                estatus: false, 
            });
            console.error('socket.ts | traerTodasSalas - Error'); 
        }
    });
}

export const terminarPartida  = async ( cliente: Socket, servidor: Server) => {
    cliente.on('terminar-partida', async (payload: { }, funcionDeRepuesta) => {
        try {   
            console.log( 'sockets.ts | terminar-partida - ok' );

            let idSocketJugador = cliente.id;
            let idPartida = await getSalasCliente(cliente);
            let partida = servidor.traerDatosPartida(idPartida); 

            //Antes de reiniciar el juego, mandamos ganadores
            let ganadores = partida.ganadores; 
            console.log('Se envían ganadores');
            cliente.to( idPartida ).emit('enviar-ganadores',{ ganadores: ganadores  });
 
            console.log('Se reinician Ganadores');
            console.log('Se reinician cartas');
            //Reiniciamos
            partida.reiniciarGanadores();
            partida.reiniciarCartas();
            
            cliente.to( idPartida ).emit('reiniciar-datos',{   });

            let monedasRepartir = 0;
            let listaJugadores = ganadores;
            let tokenAdmin = '';
            try{
                monedasRepartir = partida.acumuladoMonedasTirada / listaJugadores.length;
                partida.acumuladoMonedasTirada = 0;
            }catch{
                console.log('Monedas repartidas división a 0');
            } 
            for(let i = 0; i < listaJugadores.length; i++){
                try{  
                    let jugadorDB = await Jugador.findById( listaJugadores[i].idJugador );
                    jugadorDB.monedas = jugadorDB.monedas + monedasRepartir; 
                     
                    const jugadorDBActualizado = await Jugador.findByIdAndUpdate( listaJugadores[i].idJugador, jugadorDB, { new: true } ); 
                    const token = await generarJWT( jugadorDBActualizado.id, jugadorDBActualizado.tipo, jugadorDBActualizado.email, jugadorDBActualizado.nombre, jugadorDBActualizado.monedas  ); 

                    if( partida.idSocketHost == listaJugadores[i].idSocketJugador ){
                        tokenAdmin = token;
                    }else{
                        cliente.to( listaJugadores[i].idSocketJugador ).emit('actualizar-token',{ token:token });
                    }

                }catch( err ){
                    console.log('sockets.ts - marcarInicioJuego - Excepción al descontar monedas '); 
                }
            }
            funcionDeRepuesta({
                estatus: true, 
                ganadores: ganadores,
                token: tokenAdmin
            });

        }catch{
            funcionDeRepuesta({
                estatus: false, 
            });
            console.error('socket.ts | terminarJuego - Error'); 
        }
    });
}