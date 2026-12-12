let Termino = require('../models/TerminoModelos')

class TerminoController {
    lista = async (req, res) => {
        let resp = await Termino.findAll()
        return res.json({
            respuesta: resp
        })
    }
}

module.exports = TerminoController
