"use strict";
var { Schema, model } = require('mongoose');
const NotificacionSchema = Schema({
    mensaje: {
        type: String,
        default: '',
    },
    titulo: {
        type: String,
        default: '',
    },
    envia: {
        type: String,
        default: '',
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = model('Notificacion', NotificacionSchema);
