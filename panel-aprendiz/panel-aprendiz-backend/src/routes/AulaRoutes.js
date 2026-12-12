let express = require('express');
let router = express.Router();
let jwt = require('jsonwebtoken');

let AulaController = require('../controllers/AulaController')

let aulaController = new AulaController()

//next --- la autenticación se hace sobre las rutas
function verificarT(req,res,next){
    let token = req.headers.authorization?.split(' ')[1] // quita la palabra Bearer
    jwt.verify(token,process.env.TOKEN_SECRET,(error,user)=>{
        if(error){
            return res.json({mensaje:'token inválido'})
        }
        else{
            req.usuario=user
            next()
        }
    })
}

router.post('/aulas/unirse', verificarT, aulaController.unirse)

module.exports = router