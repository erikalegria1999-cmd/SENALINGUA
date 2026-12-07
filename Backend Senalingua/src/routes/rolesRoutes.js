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

rutaRoles.post("/registrarComida",VerificarToken, roles.GuardarRol)
rutaRoles.get("/verComida",VerificarToken,roles.VerRol)
rutaRoles.get("/buscarComida/:id",VerificarToken,roles.BuscarId)
rutaRoles.put("/editarComida/:id",VerificarToken,roles.ActualizarRol)
rutaRoles.delete("/eliminarComida/:id",VerificarToken,roles.EliminarRol)

module.exports = rutaRoles