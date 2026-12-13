const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')

const AulaController = require('../controllers/AulaController')
const aulaController = new AulaController()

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

router.post('/aulas/unirse', verificarT, aulaController.unirse)

module.exports = router