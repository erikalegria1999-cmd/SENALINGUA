const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 7000

app.use(express.json())
app.use(cors())

//Rutas
const rutaUsuario = require("./src/routes/usuarioRoutes")
const rutaRoles = require("./src/routes/rolesRoutes")
const rutaAcceso = require("./src/routes/accesoRoutes")

app.use("/usuario",rutaUsuario)
app.use("/roles",rutaRoles)
app.use("/acceso",rutaAcceso)

app.listen(PORT,()=>{
console.log("servidor en funcionamiento "+ PORT)
})





