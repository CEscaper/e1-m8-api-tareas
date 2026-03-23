// se importa Sequelize de la libreria que instalamos
const { Sequelize } = require('sequelize');

// se cargan las variables del archivo .env
require('dotenv').config();

// se crea la conexion con los datos de la base de datos
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
  }
);

// se exporta la conexion para usarla en otros archivos
module.exports = sequelize;