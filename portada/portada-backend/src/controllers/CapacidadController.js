let Capacidad = require('../models/CapacidadModelos')

class CapacidadController {
    lista = async (req, res) => {
        let resp = await Capacidad.findAll()
        return res.json({
            respuesta: resp
        })
    }
}

module.exports = CapacidadController
