const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')

const DiagnosticoController = require('../controllers/DiagnosticoController')
const diagnosticoController = new DiagnosticoController()

function verificarT(req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).json({ mensaje: 'Token requerido' })
    }

    const partes = authHeader.split(' ')
    const token = partes.length === 2 ? partes[1] : authHeader

    jwt.verify(token, process.env.TOKEN_SECRETO, (error, user) => {
        if (error) {
            return res.status(401).json({ mensaje: 'Token inválido' })
        }
        req.usuario = user
        next()
    })
}

router.post('/diagnostico', verificarT, diagnosticoController.guardar)

module.exports = router
