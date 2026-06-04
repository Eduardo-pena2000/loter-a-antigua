"use strict";
var { Schema, model } = require('mongoose');
const AdminSchema = Schema({
    nombre: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        default: 'ADMIN_ROLE'
    },
    uid: {
        type: String,
    },
});
module.exports = model('Admin', AdminSchema);
