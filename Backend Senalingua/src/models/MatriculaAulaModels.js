const conexion = require("../config/db")
const { DataTypes } = require("sequelize")

const MatriculaAula = conexion.define(
    "MatriculaAula",
    {
        id_usuario: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        id_aula: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false
        },
        fecha_inscripcion: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
        tableName: "matriculaaula",
        timestamps: false
    }
)

module.exports = MatriculaAula