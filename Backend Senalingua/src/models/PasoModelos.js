const conect = require('../config/db');
const { DataTypes } = require('sequelize');

const Paso = conect.define(
  'Paso',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING(120),
      allowNull: false
    },
    icono: {
      type: DataTypes.STRING(10),
      allowNull: false
    }
  },
  {
    tableName: 'pasos_ruta',
    timestamps: false
  }
);

module.exports = Paso;