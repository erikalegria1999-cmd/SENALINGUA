const conect = require('../config/db');
const { DataTypes } = require('sequelize');

const Capacidad = conect.define(
  'Capacidad',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING(300),
      allowNull: false
    },
    icono: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    color: {
      type: DataTypes.STRING(20),
      allowNull: false
    }
  },
  {
    tableName: 'capacidades',
    timestamps: false
  }
);

module.exports = Capacidad;