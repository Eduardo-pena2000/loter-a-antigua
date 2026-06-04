var { Schema, model } = require('mongoose');

const RecuperacionSchema = Schema({
    token: {
        type: String,
        default: '', 
    },
    correo: {
        type: String,
        default: '', 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }, 
    expires: { 
        type: Date, 
        default: Date.now 
    } 
});

    module.exports = model( 'Recuperacion', RecuperacionSchema );