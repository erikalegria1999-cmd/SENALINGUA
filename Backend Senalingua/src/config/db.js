const { Sequelize } = require("sequelize")
require("dotenv").config()

const conexion = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DIALECT,
        dialectOptions: {
            allowPublicKeyRetrieval: true
        }
    }
)

conexion.authenticate((error) => {
    if (error) {
        console.log("error en la conexion")
        console.log(error.message)
    } else {
        console.log("conexion realizada")
    }
})

module.exports = conexion