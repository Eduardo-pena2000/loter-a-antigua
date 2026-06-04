"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = __importDefault(require("./classes/server"));
const router_1 = __importDefault(require("./routes/router"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
require('dotenv').config();
const { dbConnection } = require('./database/config');
const server = server_1.default.instance;
// CORS { origin: true, credentials: true  }
server.app.use((0, cors_1.default)());
// BodyParser
// Directorio público
server.app.use(body_parser_1.default.urlencoded({ extended: true }));
server.app.use(body_parser_1.default.json());
// BD
dbConnection();
// Rutas de servicios 
server.app.use('/', router_1.default);
//Se inicia el servidor. Sockets en clase servidor.
server.start();
