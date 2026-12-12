let Progreso = require('../models/ProgresoModelos')

class ProgresoController {
    lista = async (req, res) => {
        let resp = await Progreso.findAll({ where: { id_usuario: req.usuario.id } })
        return res.json({
            respuesta: resp
        })
    }

    guardar = async (req, res) => {
        let { leccion, puntaje, total } = req.body
        let busca = await Progreso.findOne({ where: { id_usuario: req.usuario.id, leccion: leccion } })
        if (busca) {
            await busca.update({ puntaje, total })
            return res.json({ mensaje: 'Progreso actualizado' })
        }
        await Progreso.create({ id_usuario: req.usuario.id, leccion, puntaje, total })
        return res.json({ mensaje: 'Progreso registrado correctamente' })
    }
}

module.exports = ProgresoController