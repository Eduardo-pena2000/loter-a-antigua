"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notificacion {
    constructor() {
        this.idSocket = '';
        this.idJugador = '';
        this.nombre = '';
        this.estatusJugador = 'A';
        this.tableros = [];
        this.tablerosDisponibles = 4;
    }
}
exports.default = Notificacion;
