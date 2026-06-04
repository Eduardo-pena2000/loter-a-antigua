
import express from 'express';
import { SERVER_PORT } from '../global/environment';
import socketIO from 'socket.io';
import http from 'http';

import * as socket from '../sockets/socket'; 
import Partida from './partida';

import { customAlphabet } from 'nanoid'
import JugadorClass from './jugador';

export default class Server {

    private static _intance: Server;

    public nombreServidor = 'Prueba servidor';
    public app: express.Application;
    public port: number;
    public juegos: Partida[] = [];

    public io: socketIO.Server;
    private httpServer: http.Server; 


    private constructor() {

        this.app = express();
        this.port = SERVER_PORT; 

        this.httpServer = new http.Server( this.app );
        this.io = socketIO( this.httpServer );

        
        this.app.use( express.static('public') );

        //Iniciamos los sockets
        this.escucharSockets();
    }

    public static get instance() {
        return this._intance || ( this._intance = new this() );
    }  

    public async crearPartida( idSocketAdmin: string, infoPartida: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre: string, idJugador: string } ){
 
        console.log('Server | crearPartida');

        let idExistente = false;
        let idPartida = '';

        try{
                
            //Creamos el id único de la partida
            do{ 
                idExistente = false;
                let nanoid = await customAlphabet('1234567890ABCDEFGH', 6);
                idPartida = '' + nanoid();
                for(let i = 0; i < this.juegos.length; i++){
                    if(this.juegos[i].idPartida == idPartida){
                        idExistente = true;
                    }
                } 
            }while(idExistente);

            //Creamos la partida y agregamos todos los datos
            let partidanueva = new Partida();
            partidanueva.idPartida = idPartida; 
 
            partidanueva.tipoSala = infoPartida.tipoSala ;
            partidanueva.tiempoCarta = infoPartida.tiempoCarta ;
            partidanueva.tipoJuego = infoPartida.tipoJuego ;
            partidanueva.totalTiradas = infoPartida.totalTiradas ;

            partidanueva.agregarAdmin( idSocketAdmin, infoPartida.nombre, infoPartida.idJugador );

            //Agregamos la partida a las partidas existentes
            this.juegos.push(partidanueva); 
            
        }catch(e){
            console.log('Excepción - Server | crearPartida ', e);
        } 
        return idPartida;
    }
    public async crearPartidaVIP( idSocketAdmin: string, infoPartida: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre: string, idJugador: string, codigoSala: string } ){
 
        console.log('Server | crearPartida');
        let idPartida = infoPartida.codigoSala; 
        console.log('Server | crearPartida : codigoSala = ', idPartida);
        try{

            let partidaAhora = this.traerDatosPartida( idPartida );
            if(partidaAhora){
                console.log("La partida VIP ya existía "+ idPartida);
                partidaAhora.setHost(idSocketAdmin, infoPartida.nombre, infoPartida.idJugador );  
            }else{
                console.log("Se crea la nueva partida VIP "+ idPartida);
                //Creamos la partida y agregamos todos los datos
                let partidanueva = new Partida();
                partidanueva.idPartida = idPartida; 
     
                //partidanueva.tipoSala = infoPartida.tipoSala ;
                partidanueva.tiempoCarta = infoPartida.tiempoCarta ;
                partidanueva.tipoJuego = infoPartida.tipoJuego ;
                partidanueva.totalTiradas = infoPartida.totalTiradas ;
                partidanueva.nivelSala = 'vip' ;
                partidanueva.tipoSala = 'A';
 
                partidanueva.cargarDatosPartidaVip();

                partidanueva.agregarAdmin( idSocketAdmin, infoPartida.nombre, infoPartida.idJugador );
    
                //Agregamos la partida a las partidas existentes
                this.juegos.push(partidanueva);  
                  
            } 
            
        }catch(e){
            console.log('Excepción - Server | crearPartida ', e);
        }  
        return idPartida;
    } 
    public async actualizarPartidaVIP( idSocketAdmin: string, infoPartida: { tipoSala: string, tiempoCarta: string, tipoJuego: string, totalTiradas: string, nombre: string, idJugador: string, codigoSala: string } ){
 
        console.log('Server | actualizarPartidaVIP');
        let idPartida = infoPartida.codigoSala; 
        console.log('Server | actualizarPartidaVIP : codigoSala = ', idPartida);
        try{

            //Creamos la partida y agregamos todos los datos
            let partidanueva = new Partida();
            partidanueva.idPartida = idPartida; 
 
            partidanueva.tipoSala = 'A' ;
            partidanueva.tiempoCarta = infoPartida.tiempoCarta ;
            partidanueva.tipoJuego = infoPartida.tipoJuego ;
            partidanueva.totalTiradas = infoPartida.totalTiradas ;

            partidanueva.agregarAdmin( idSocketAdmin, infoPartida.nombre, infoPartida.idJugador );

            //Agregamos la partida a las partidas existentes
            this.juegos.push(partidanueva); 
            
        }catch(e){
            console.log('Excepción - Server | crearPartida ', e);
        } 
        console.log('Partida VIP Creada ' + idPartida);
        return idPartida;
    }
    public traerDatosPartida( idPartida: string ) {
        console.log('Server | traerDatosPartida');
        let partida = this.juegos.filter( juego => idPartida == juego.idPartida);
        return partida[0];
    } 
    public traerPartidasAlAzar(){
        console.log('Server | traerDatosPartida');
        let partidas : Partida[] = [];
        let partidasPublicasServidor = this.juegos.filter( partida => partida.tipoSala == 'B');

        if(partidasPublicasServidor.length <= 10){
            return partidasPublicasServidor;
        }
        do{
            let partidaTemp = partidasPublicasServidor[Math.floor(Math.random() * partidasPublicasServidor.length)];
            let enPartidas = false;
            for(let i = 0; i < partidas.length ; i++){
                if(partidas[i].idPartida == partidaTemp.idPartida){
                    enPartidas = true;
                }
            }
            if( !enPartidas ){
                partidas.push( partidaTemp );
            } 
        }while( partidas.length < 10 ); 

        return partidas;
    }  

    public eliminarPartida( idPartida: string ){
        console.log('Server | eliminarPartida');
        this.juegos = this.juegos.filter( juego => idPartida != juego.idPartida)
    }
    public sacarClientePartida(idSocketJugador: string, idPartida: string){ 
        let jugadores: JugadorClass[]= [];
        try{  
            console.log('Server | sacarClientePartida - idSocketJugador', idSocketJugador,'idPartida', idPartida);

            let partida = this.traerDatosPartida( idPartida );
             
            partida.jugadores = partida.jugadores.filter( jugador => jugador.idSocket != idSocketJugador);
            
            console.log('partida.jugadores');
            console.log(partida.jugadores);
  
            jugadores = partida.jugadores;

            if(partida.jugadores.length == 0 && partida.nivelSala == 'free'){
                this.eliminarPartida( idPartida );
            }
        }catch{
            console.error('Server | sacarClientePartida - Error al sacar el cliente de la partida');
        }
        return jugadores;
    } 
    public ingresarClientePartida(idSocketJugador: string, idPartida: string, nombreJugador: string, idJugador: string, tablerosDisponibles: number){ 
        try{
            console.log('Server | ingresarClientePartida - idSocketJugador', idSocketJugador,'idPartida', idPartida, 'idJugador', idJugador);

            let partida = this.traerDatosPartida( idPartida );

            let jugador = new JugadorClass();

            jugador.idSocket = idSocketJugador;
            jugador.nombre = nombreJugador;
            jugador.idJugador = idJugador;
            jugador.tablerosDisponibles = tablerosDisponibles;

            let jugadorConectado    = partida.jugadores.filter( (jugadorActivo) => {
                return jugadorActivo.idJugador == idJugador;
            } );   

            partida.jugadores.push(jugador); //filter( jugador => jugador.idSocket != idSocketJugador)
            
            return { partida, jugadorConectado };
        }catch{
            console.error('Server | ingresarClientePartida - Error al ingresar el cliente de la partida');
        }
        return new Partida();
    }

    public getSalas(){
        return this.juegos;
    }

    private escucharSockets() {
        //console.log('Server | escucharSockets');
        //Código de sockets
        console.log('Escuchando conexiones - sockets');
        this.io.on('connection', cliente => {

            console.log('Cliente conectado ', cliente.id); 

            // El socket escucha a estas funciones     
            //Funciones de sala
            socket.crearSala( cliente, this );
            socket.crearSalaVIP( cliente, this );
            socket.cerrarSala( cliente, this );
            socket.actualizarSalaVIP( cliente, this );
            socket.actualizarNoPartidaVIP( cliente, this );
            socket.ingresarJugador( cliente, this );
            socket.ingresarJugadorVIP( cliente, this );
            socket.actualizarTipoJuego( cliente, this );
            socket.actualizarTiempoJuego( cliente, this );
            socket.actualizarTipoSala( cliente, this );
            socket.actualizarTotalTiradas( cliente, this );
            socket.marcarInicioJuego( cliente, this );
            socket.actualizarHost(cliente, this);
            
            //Funciones de jugador
            socket.desconectarPartida( cliente, this );
            socket.usarTableroJuego( cliente, this );
            socket.retirarTableroJuego( cliente, this );
            socket.cambiarEstatusJugador( cliente, this );

            //Funciones de juego
            socket.traerJuegosFree( cliente, this );
            socket.traerTodasSalas( cliente, this );
            socket.sacarCarta( cliente, this );
            socket.validarGanador( cliente, this );
            socket.terminarJuego( cliente, this );
            socket.terminarPartida( cliente, this );
            socket.expulsarJugador( cliente, this );
            socket.reiniciarPartida(cliente, this );
            socket.getJugadoresSala(cliente, this );
            socket.getGananciasJugador(cliente, this );
            socket.getInfoSalaVIP(cliente, this );
            
            socket.desconectar( cliente, this );
            
            //Funciones Admin
            socket.enviarMensajeVIP(cliente, this );
        });
        
    }

    start( ) {
        //INICIO DEL SOCKET
        this.httpServer.listen( this.port  );
        console.log(`Servidor corriendo en el puerto ${ this.port  } `);
    }

}