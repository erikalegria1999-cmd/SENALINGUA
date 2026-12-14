const conexion = require("../config/db")
const { DataTypes } = require("sequelize")

const ProgresoLeccion = conexion.define(
    "ProgresoLeccion",
    {
        id_progreso: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        id_usuario: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        id_leccion: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        completado: {
            type: DataTypes.TINYINT(1),
            allowNull: false,
            defaultValue: 0
        },
        fecha_cambio: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
        tableName: "progresoleccion",
        timestamps: false
    }
)

module.exports = ProgresoLeccion