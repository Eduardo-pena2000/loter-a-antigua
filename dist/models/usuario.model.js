"use strict";
var { Schema, model } = require('mongoose');
const UsuarioSchema = Schema({
    nombre: {
        type: String,
        required: true
    },
    edad: {
        type: String,
        required: true
    },
    genero: {
        type: String,
        required: true,
    },
    escolaridad: {
        type: String,
        required: true,
    },
    estado: {
        type: String,
        required: true,
    },
    carrera: {
        type: String,
        required: true,
    },
    encuesta: {
        type: String,
        required: true,
    },
});
/*
UsuarioSchema.method('toJSON', () => {
    
    const { __v, _id, ...object } = this.toObject();
    object.uid = _id;
    return object;
});
UsuarioSchema.method('toJSON', () => {
    
    const { __v, _id, ...object } = this.toObject();
    object.uid = _id;
    return object;
}); */
module.exports = model('Usuario', UsuarioSchema);
