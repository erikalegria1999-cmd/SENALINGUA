const conect = require('../db/db');
const { DataTypes } = require('sequelize');

const Usuario = conect.define(
  'Usuario',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    correo: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    rol: {
      type: DataTypes.STRING(20),
      defaultValue: 'aprendiz'
    },
    nivel_cefr: {
      type: DataTypes.STRING(2)
    },
    id_aula: {
      type: DataTypes.INTEGER
    }
  },
  {
    tableName: 'usuarios',
    timestamps: false
  }
);

module.exports = Usuario;