const UsuarioControllers = require("../controllers/usuarioControllers")
const express = require("express")
const rutaUsuario = express.Router()
const usuario = new UsuarioControllers()

require("dotenv").config()
const jwt = require("jsonwebtoken")

function VerificarToken(req, res, next) {
    let token = req.headers.authorization
    if (!token) {
        return res.json({
            mensaje: "token invalido"
        })
    }
    let tokenSB = token.split(" ")[1]
    jwt.verify(tokenSB, process.env.TOKEN_SECRETO, (error, usuario) => {
        if (error) {
            return res.json({
                mensaje: "token invalido"
            })
        } else {
            req.usuario = usuario
            next()
        }
    })
}

rutaUsuario.post("/registrarUsuario", usuario.GuardarUsuario)
rutaUsuario.get("/verUsuario", VerificarToken, usuario.VerUsuario)
rutaUsuario.get("/buscarUsuario/:id", VerificarToken, usuario.BuscarId)
rutaUsuario.put("/actualizarUsuario/:id", VerificarToken, usuario.ActualizarUsuario)
rutaUsuario.delete("/eliminarUsuario/:id", VerificarToken, usuario.EliminarUsuario)

module.exports = rutaUsuario