// se importa DataTypes para definir el tipo de cada columna
const { DataTypes } = require('sequelize');

// se importa la conexion que creamos en database.js
const sequelize = require('../config/database');

// se define el modelo Tarea con sus columnas
const Tarea = sequelize.define('Tarea', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
  },
  completada: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

// se exporta el modelo para usarlo en otros archivos
module.exports = Tarea;