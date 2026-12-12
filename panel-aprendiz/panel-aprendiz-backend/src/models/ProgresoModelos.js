const conect = require('../db/db');
const { DataTypes } = require('sequelize');

const Progreso = conect.define(
  'Progreso',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    leccion: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    puntaje: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    total: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: 'progreso',
    timestamps: false
  }
);

module.exports = Progreso;