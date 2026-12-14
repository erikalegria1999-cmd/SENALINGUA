const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 7000

app.use(express.json())
app.use(cors())

// Rutas existentes
const rutaUsuario = require("./src/routes/usuarioRoutes")
const rutaRoles = require("./src/routes/rolesRoutes")
const rutaAcceso = require("./src/routes/accesoRoutes")
const capacidadRoutes = require("./src/routes/CapacidadRoutes")
const pasoRoutes = require("./src/routes/PasoRoutes")
const terminoRoutes = require("./src/routes/TerminoRoutes")

// Rutas del aprendiz (ajusta la carpeta si no están dentro de ./src/routes/)
const rutaAula = require("./src/routes/AulaRoutes")
const rutaProgreso = require("./src/routes/ProgresoRoutes")
const rutaDiagnostico = require("./src/routes/DiagnosticoRoutes")

app.use("/usuario", rutaUsuario)
app.use("/roles", rutaRoles)
app.use("/acceso", rutaAcceso)
app.use("/api", capacidadRoutes)
app.use("/api", pasoRoutes)
app.use("/api", terminoRoutes)
app.use("/api", rutaAula)
app.use("/api", rutaProgreso)
app.use("/api", rutaDiagnostico)

app.listen(PORT, () => {
    console.log("servidor en funcionamiento " + PORT)
})