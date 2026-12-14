const conect = require('../config/db');
const { DataTypes } = require('sequelize');

const Termino = conect.define(
  'Termino',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    texto: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    tipo: {
      type: DataTypes.STRING(10),
      allowNull: false
    }
  },
  {
    tableName: 'terminos_tecnicos',
    timestamps: false
  }
);

module.exports = Termino;