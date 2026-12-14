const conexion = require("../config/db")
const { DataTypes } = require("sequelize")

const Aula = conexion.define(
    "Aula",
    {
        id_aula: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        codigo_aula: {
            type: DataTypes.STRING(10),
            allowNull: false,
            unique: true
        },
        nombre_aula: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        ficha_SENA: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        id_instructor: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        fecha_creacion: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
        tableName: "aulas",
        timestamps: false
    }
)

module.exports = Aula