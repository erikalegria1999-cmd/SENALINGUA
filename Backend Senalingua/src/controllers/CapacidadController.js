let Capacidad = require("../models/CapacidadModelos")

class CapacidadController {
    lista = async (req, res) => {
        try {
            let resp = await Capacidad.findAll()
            return res.status(200).json({
                respuesta: resp
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al consultar capacidades",
                error: error.message
            })
        }
    }
}

module.exports = CapacidadController