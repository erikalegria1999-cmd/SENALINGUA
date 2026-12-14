const Usuarios = require("../models/modelsUsuario")
const Roles = require("../models/modalsRoles")

const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
require("dotenv").config()

class AccesoControllers {
    RegistrarUsuario = async (req, res) => {
        try {
            const { nombre, apellidos, correo, contraseña, genero, id_rol } = req.body

            if (!nombre || !apellidos || !correo || !contraseña || !genero || !id_rol) {
                return res.status(400).json({
                    mensaje: "Todos los campos son obligatorios"
                })
            }

            const existeUsuario = await Usuarios.findOne({
                where: { correo }
            })

            if (existeUsuario) {
                return res.status(409).json({
                    mensaje: "El correo ya está registrado"
                })
            }

            const passwordBcrypt = await bcrypt.hash(contraseña, 10)
            const generoMinuscula = String(genero).toLowerCase()

            const respuesta = await Usuarios.create({
                nombre,
                apellidos,
                correo,
                contraseña: passwordBcrypt,
                genero: generoMinuscula,
                id_rol,
                fecha_registro: new Date()
            })

            const idUsuario = respuesta.idusuario || respuesta.id

            const token = jwt.sign(
                {
                    id: idUsuario,
                    correo: respuesta.correo
                },
                process.env.TOKEN_SECRETO,
                {
                    expiresIn: process.env.EXPIRES_IN
                }
            )

            return res.status(201).json({
                mensaje: "Usuario registrado correctamente",
                usuario: correo,
                token
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al registrar usuario",
                error: error.message
            })
        }
    }

    Inicio = async (req, res) => {
        try {
            const { correo, contraseña } = req.body

            if (!correo || !contraseña) {
                return res.status(400).json({
                    mensaje: "Correo y contraseña obligatorios"
                })
            }

            const datos = await Usuarios.findOne({
                where: { correo }
            })

            if (!datos) {
                return res.status(401).json({
                    mensaje: "Credenciales incorrectas"
                })
            }

            const validarPassword = await bcrypt.compare(
                contraseña,
                datos.contraseña
            )

            if (!validarPassword) {
                return res.status(401).json({
                    mensaje: "Credenciales incorrectas"
                })
            }

            const idUsuario = datos.idusuario || datos.id
            const rolEncontrado = await Roles.findByPk(datos.id_rol)

            const token = jwt.sign(
                {
                    id: idUsuario,
                    correo: datos.correo,
                    id_rol: datos.id_rol
                },
                process.env.TOKEN_SECRETO,
                {
                    expiresIn: process.env.EXPIRES_IN
                }
            )

            return res.status(200).json({
                mensaje: "Inicio de sesión exitoso",
                usuario: {
                    idusuario: idUsuario,
                    nombre: datos.nombre,
                    apellidos: datos.apellidos,
                    correo: datos.correo,
                    id_rol: datos.id_rol,
                    nivel_cefr: datos.nivel_cefr,
                    rol: rolEncontrado ? rolEncontrado.nombrerol : ""
                },
                token
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al iniciar sesión",
                error: error.message
            })
        }
    }
}

module.exports = AccesoControllers