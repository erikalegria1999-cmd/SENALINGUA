let express = require('express');
let router = express.Router();

let CapacidadController = require('../controllers/CapacidadController')

let capacidadController = new CapacidadController()

// Ruta pública: la portada no pide inicio de sesión
router.get('/capacidades', capacidadController.lista)

module.exports = router
