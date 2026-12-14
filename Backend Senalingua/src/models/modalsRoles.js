let conexion = require("../config/db")
let {DataTypes} = require("sequelize")

const Roles = conexion.define("roles",{
    idrol:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true 
    },
    nombrerol:{
        type: DataTypes.STRING(30),
        allowNull: true 
    }
},{
    tableName: "roles",
    timestamps: false 
})

    Roles.associate = (models)=>{
        Roles.hasMany(models.usuarios,{
            foreignKey: "id_rol",
            as: "usuarios"
        })
    }

    module.exports = Roles