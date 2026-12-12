let Paso = require('../models/PasoModelos')

class PasoController {
    lista = async (req, res) => {
        let resp = await Paso.findAll()
        return res.json({
            respuesta: resp
        })
    }
}

module.exports = PasoController
