const conect = require('../db/db');
const { DataTypes } = require('sequelize');

const Aula = conect.define(
  'Aula',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    ficha: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    programa: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    codigo_acceso: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true
    },
    id_instructor: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: 'aulas',
    timestamps: false
  }
);

module.exports = Aula;