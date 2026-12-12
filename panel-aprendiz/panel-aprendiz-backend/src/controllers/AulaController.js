let Aula = require('../models/AulaModelos')
let Usuario = require('../models/UsuarioModelos')

class AulaController {
    unirse = async (req, res) => {
        let { codigo } = req.body
        let busca = await Aula.findOne({ where: { codigo_acceso: codigo.toUpperCase() } })
        if (!busca) {
            return res.json({ mensaje: 'El código no existe' })
        }
        await Usuario.update({ id_aula: busca.id }, { where: { id: req.usuario.id } })
        return res.json({ mensaje: 'Te uniste al aula correctamente' })
    }
}

module.exports = AulaController