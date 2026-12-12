require('dotenv').config();
const { Sequelize } = require('sequelize');

let conexion = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DIALECT,
        // MySQL 8 pide este permiso para conectarse en localhost sin SSL
        dialectOptions: {
            allowPublicKeyRetrieval: true
        }
    }
);

module.exports = conexion;