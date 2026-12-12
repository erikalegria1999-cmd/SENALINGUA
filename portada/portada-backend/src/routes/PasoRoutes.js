let express = require('express');
let router = express.Router();

let PasoController = require('../controllers/PasoController')

let pasoController = new PasoController()

// Ruta pública: la portada no pide inicio de sesión
router.get('/pasos', pasoController.lista)

module.exports = router
