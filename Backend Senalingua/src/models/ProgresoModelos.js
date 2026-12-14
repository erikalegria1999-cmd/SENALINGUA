const conexion = require("../config/db")
const { DataTypes } = require("sequelize")

// Resultado que saca el aprendiz en cada lección (por ejemplo "m1-l1": 2 de 3)
const Progreso = conexion.define(
    "Progreso",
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
        leccion: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        puntaje: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        total: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        tableName: "progreso_lecciones",
        timestamps: false
    }
)

module.exports = Progreso
