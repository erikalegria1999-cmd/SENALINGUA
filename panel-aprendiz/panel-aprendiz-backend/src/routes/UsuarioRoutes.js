let express = require('express')
let router = express.Router()

let UsuarioController = require('../controllers/UsuarioController')

let usuarioController = new UsuarioController()

router.post('/login', usuarioController.login)

module.exports = router