const Usuarios = require("../models/modelsUsuario")

const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
require("dotenv").config()

class AccesoControllers{
    RegistrarUsuario= async(req,res)=>{
        const{nombre,apellido,correo,contraseña,id_rol,fecha_registro}=req.body
        if(!nombre||!apellido||!correo||!contraseña||!id_rol||!fecha_registro){
            return res.json({
                mensjae: "Todos los campos son obligatorios"
            })
        }
        const existeUsuario = await Usuarios.findOne({
            where: { correo }
        })
        if (existeUsuario) {
            return res.json({
                mensaje: "El correo ya está registrado"
            })
        }
        const passwordBcrypt = await bcrypt.hash(contraseña, 10)
        const respuesta = await Usuarios.create({
            nombre,
            correo,
            contraseña: passwordBcrypt
        })
        const token = jwt.sign({
            id: respuesta.id,
            correo: respuesta.correo
        },
        process.env.TOKEN_SECRETO,
        {
            expiresIn: process.env.EXPIRES_IN
        })
        return res.json({
            mensaje: "Usuario registrado correctamente",
            usuario: correo,
            token
        })
    }//RegistrarUsuario
    Inicio = async (req, res) => {
        const { correo, contraseña } = req.body
        if (!correo || !contraseña) {
            return res.json({
                mensaje: "Correo y contraseña obligatorios"
            })
        }
        const datos = await Usuarios.findOne({
            where: { correo }
        })
        if (!datos) {
            return res.json({
                mensaje: "Credenciales incorrectas"
            })
        }
        const validarPassword = await bcrypt.compare(
            contraseña,
            datos.contraseña
        )
        if (!validarPassword) {
            return res.json({
                mensaje: "Credenciales incorrectas"
            })
        }
        const token = jwt.sign({
            id: datos.id,
            correo: datos.correo
        },
        process.env.TOKEN_SECRETO,
        {
            expiresIn: process.env.EXPIRES_IN
        })

        return res.json({
            mensaje: "Inicio de sesión exitoso",
            usuario: datos.correo,
            token
        })
    }//inicio
}
module.exports = AccesoControllers