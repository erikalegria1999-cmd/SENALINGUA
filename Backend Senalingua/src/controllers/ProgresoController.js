const Progreso = require("../models/ProgresoModelos")

class ProgresoController {
    lista = async (req, res) => {
        try {
            const idUsuario = req.usuario.idusuario || req.usuario.id
            const resp = await Progreso.findAll({ where: { id_usuario: idUsuario } })

            return res.status(200).json({
                respuesta: resp
            })
        } catch (error) {
            console.log("Error al listar progreso:", error)
            return res.status(500).json({ mensaje: "Error al consultar progreso", error: error.message })
        }
    }

    guardar = async (req, res) => {
        try {
            const { leccion, puntaje, total } = req.body

            if (!leccion || puntaje === undefined || total === undefined) {
                return res.status(400).json({ mensaje: "Faltan datos del progreso" })
            }

            const idUsuario = req.usuario.idusuario || req.usuario.id

            const busca = await Progreso.findOne({
                where: { id_usuario: idUsuario, leccion: leccion }
            })

            if (busca) {
                await busca.update({ puntaje, total })
                return res.status(200).json({ mensaje: "Progreso actualizado" })
            }

            await Progreso.create({
                id_usuario: idUsuario,
                leccion,
                puntaje,
                total
            })

            return res.status(201).json({ mensaje: "Progreso registrado correctamente" })
        } catch (error) {
            console.log("Error al guardar progreso:", error)
            return res.status(500).json({ mensaje: "Error al guardar progreso", error: error.message })
        }
    }
}

module.exports = ProgresoController
