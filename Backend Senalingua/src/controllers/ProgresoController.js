const ProgresoLeccion = require("../models/ProgresoLeccionModelos")

class ProgresoController {
    lista = async (req, res) => {
        try {
            const idUsuario = req.usuario.idusuario || req.usuario.id
            const resp = await ProgresoLeccion.findAll({
                where: { id_usuario: idUsuario }
            })

            return res.status(200).json({
                respuesta: resp
            })
        } catch (error) {
            console.log("Error al listar progreso:", error)
            return res.status(500).json({
                mensaje: "Error al consultar el progreso",
                error: error.message
            })
        }
    }

    guardar = async (req, res) => {
        try {
            const { id_leccion, completado } = req.body

            if (!id_leccion || completado === undefined) {
                return res.status(400).json({
                    mensaje: "Faltan datos del progreso (id_leccion y completado)"
                })
            }

            const idUsuario = req.usuario.idusuario || req.usuario.id

            const busca = await ProgresoLeccion.findOne({
                where: {
                    id_usuario: idUsuario,
                    id_leccion: id_leccion
                }
            })

            if (busca) {
                await busca.update({
                    completado: completado ? 1 : 0,
                    fecha_cambio: new Date()
                })
                return res.status(200).json({ mensaje: "Progreso actualizado" })
            }

            await ProgresoLeccion.create({
                id_usuario: idUsuario,
                id_leccion: id_leccion,
                completado: completado ? 1 : 0,
                fecha_cambio: new Date()
            })

            return res.status(201).json({ mensaje: "Progreso registrado correctamente" })
        } catch (error) {
            console.log("Error al guardar progreso:", error)
            return res.status(500).json({
                mensaje: "Error al guardar el progreso",
                error: error.message
            })
        }
    }
}

module.exports = ProgresoController