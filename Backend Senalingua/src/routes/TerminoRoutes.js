let express = require('express');
let router = express.Router();

let TerminoController = require('../controllers/TerminoController')

let terminoController = new TerminoController()

// Ruta pública: la portada no pide inicio de sesión
router.get('/terminos', terminoController.lista)

module.exports = router
