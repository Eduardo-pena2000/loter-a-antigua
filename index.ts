import Server from './classes/server';
import router from './routes/router';
import bodyParser from 'body-parser';
import cors from 'cors';

require('dotenv').config();

const { dbConnection } = require('./database/config');
  
const server = Server.instance;

// CORS { origin: true, credentials: true  }
server.app.use( cors() );
// BodyParser
// Directorio público


server.app.use( bodyParser.urlencoded({ extended: true }) );
server.app.use( bodyParser.json() );
// BD
dbConnection();

// Rutas de servicios 
server.app.use('/', router );

//Se inicia el servidor. Sockets en clase servidor.
server.start();
