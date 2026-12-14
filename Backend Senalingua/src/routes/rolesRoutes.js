const RolesController = require("../controllers/rolesControllers")
const express = require("express")
const rutaRoles = express.Router()
const roles = new RolesController()

require("dotenv").config()
const jwt = require("jsonwebtoken")

function VerificarToken(req,res,next){
    let token = req.headers.authorization
    if(!token){
        return res.json({
            mensaje: "Token invalido"
        })
    }
    let tokenSB = token.split(" ")[1]
    jwt.verify(tokenSB, process.env.TOKEN_SECRETO,
        (error,usuario)=>{
            if(error){
                return res.json({
                    mensaje: "token invalido"
                })
            }else{
                req.usuario = usuario
                next()
            }
        }
    )
}

rutaRoles.post("/registrarRoles",VerificarToken, roles.GuardarRol)
rutaRoles.get("/verRoles",roles.VerRol)
rutaRoles.get("/buscarRoles/:id",VerificarToken,roles.BuscarId)
rutaRoles.put("/editarRoles/:id",VerificarToken,roles.ActualizarRol)
rutaRoles.delete("/eliminarRoles/:id",VerificarToken,roles.EliminarRol)

module.exports = rutaRoles