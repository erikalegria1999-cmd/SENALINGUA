const Usuarios = require("../models/modelsUsuario")
const bcrypt = require("bcrypt")

class UsuarioControllers {
    GuardarUsuario = async (req, res) => {
        try {
            const { nombre, apellidos, correo, contraseña, genero, id_rol, fecha_registro } = req.body

            if (!nombre || !apellidos || !correo || !contraseña || !id_rol || !genero) {
                return res.status(400).json({
                    mensaje: "Todos los campos son obligatorios"
                })
            }

            const existeCorreo = await Usuarios.findOne({ where: { correo } })
            if (existeCorreo) {
                return res.status(409).json({
                    mensaje: "El correo ya esta registrado"
                })
            }

            const passwordEncriptada = await bcrypt.hash(contraseña, 10)
            const generoNormalizado = String(genero).toLowerCase()

            const resultado = await Usuarios.create({
                nombre,
                apellidos,
                correo,
                contraseña: passwordEncriptada,
                id_rol,
                genero: generoNormalizado,
                fecha_registro: fecha_registro || new Date()
            })

            return res.status(201).json({
                mensaje: "usuario registrado correctamente",
                resultado: {
                    idusuario: resultado.idusuario,
                    nombre: resultado.nombre,
                    apellidos: resultado.apellidos,
                    correo: resultado.correo,
                    genero: resultado.genero,
                    id_rol: resultado.id_rol,
                    fecha_registro: resultado.fecha_registro
                }
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al guardar usuario",
                error: error.message
            })
        }
    }

    VerUsuario = async (req, res) => {
        try {
            const respuesta = await Usuarios.findAll({
                attributes: { exclude: ["contraseña"] }
            })
            return res.status(200).json({
                respuesta
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al obtener usuarios",
                error: error.message
            })
        }
    }

    BuscarId = async (req, res) => {
        try {
            const { id } = req.params
            const buscar = await Usuarios.findByPk(id, {
                attributes: { exclude: ["contraseña"] }
            })
            if (!buscar) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                })
            }
            return res.status(200).json({
                resultado: buscar
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al buscar usuario",
                error: error.message
            })
        }
    }

    ActualizarUsuario = async (req, res) => {
        try {
            const { id } = req.params
            const { nombre, apellidos, correo, contraseña, genero, id_rol } = req.body
            const buscar = await Usuarios.findByPk(id)

            if (!buscar) {
                return res.status(404).json({
                    mensaje: "usuario no encontrado"
                })
            }

            const datosActualizados = {
                nombre: nombre ? nombre : buscar.nombre,
                apellidos: apellidos ? apellidos : buscar.apellidos,
                correo: correo ? correo : buscar.correo,
                genero: genero ? String(genero).toLowerCase() : buscar.genero,
                id_rol: id_rol ? id_rol : buscar.id_rol,
                contraseña: buscar.contraseña
            }

            if (contraseña) {
                datosActualizados.contraseña = await bcrypt.hash(contraseña, 10)
            }

            await buscar.update(datosActualizados)

            return res.status(200).json({
                mensaje: "Usuario Actualizado Correctamente",
                resultado: {
                    idusuario: buscar.idusuario,
                    nombre: buscar.nombre,
                    apellidos: buscar.apellidos,
                    correo: buscar.correo,
                    genero: buscar.genero,
                    id_rol: buscar.id_rol
                }
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar usuario",
                error: error.message
            })
        }
    }

    EliminarUsuario = async (req, res) => {
        try {
            const { id } = req.params
            const buscar = await Usuarios.findByPk(id)

            if (!buscar) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                })
            }

            await buscar.destroy()
            return res.status(200).json({
                mensaje: "usuario eliminado"
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar usuario",
                error: error.message
            })
        }
    }
}

module.exports = UsuarioControllers