const conexion = require("../config/db")
const { DataTypes } = require("sequelize")

const Usuarios = conexion.define(
    "usuarios",
    {
        idusuario: {
            type: DataTypes.INTEGER.UNSIGNED,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        correo: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
        },
        id_rol: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false,
        },
        contraseña: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(60),
            allowNull: false,
        },
        apellidos: {
            type: DataTypes.STRING(60),
            allowNull: false,
        },
        genero: {
            type: DataTypes.ENUM("masculino", "femenino", "otro"),
            allowNull: true
        },
        nivel_cefr: {
            type: DataTypes.STRING(2),
            allowNull: true
        },
        fecha_registro: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: "usuarios",
        timestamps: false,
    })
Usuarios.associate = (models) => {
    Usuarios.belongsTo(models.roles, {
        foreignKey: "id_rol",
        as: "rol"
    })
}

module.exports = Usuarios