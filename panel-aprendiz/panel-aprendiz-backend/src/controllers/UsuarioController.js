let Usuario = require('../models/UsuarioModelos')
let bcrypt = require('bcrypt')
let jwt = require('jsonwebtoken')

class UsuarioController {
    login = async (req, res) => {
        let { correo, password } = req.body
        let busca = await Usuario.findOne({ where: { correo: correo } })
        if (!busca) {
            return res.json({ mensaje: 'Usuario no encontrado' })
        }
        let valida = await bcrypt.compare(password, busca.password)
        if (!valida) {
            return res.json({ mensaje: 'Contraseña incorrecta' })
        }
        let token = jwt.sign({ id: busca.id }, process.env.TOKEN_SECRET, { expiresIn: '1h' })
        return res.json({
            usuario: busca.nombre,
            nivel: busca.nivel_cefr,
            token: token
        })
    }
}

module.exports = UsuarioController