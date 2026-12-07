const AccesoControllers = require("../controllers/accesoControllers")
const express = require("express")
const rutaAcceso = express.Router()
const acceso = new AccesoControllers()

rutaAcceso.post("/registrarAcceso",acceso.RegistrarUsuario)
rutaAcceso.post("/inicio",acceso.Inicio)

module.exports = rutaAcceso