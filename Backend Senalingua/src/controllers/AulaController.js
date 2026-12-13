const Aula = require("../models/AulaModels")
const MatriculaAula = require("../models/MatriculaAulaModels")

class AulaController {
    unirse = async (req, res) => {
        try {
            const { codigo } = req.body

            if (!codigo) {
                return res.status(400).json({ mensaje: "Debes ingresar un código de aula" })
            }

            const codigoLimpio = String(codigo).toUpperCase()
            const aulaEncontrada = await Aula.findOne({
                where: { codigo_aula: codigoLimpio }
            })

            if (!aulaEncontrada) {
                return res.status(404).json({ mensaje: "El código de aula no existe" })
            }

            const idUsuario = req.usuario.idusuario || req.usuario.id

            const yaMatriculado = await MatriculaAula.findOne({
                where: {
                    id_usuario: idUsuario,
                    id_aula: aulaEncontrada.id_aula
                }
            })

            if (yaMatriculado) {
                return res.status(200).json({
                    mensaje: "Ya estás matriculado en esta aula",
                    aula: aulaEncontrada
                })
            }

            await MatriculaAula.create({
                id_usuario: idUsuario,
                id_aula: aulaEncontrada.id_aula,
                fecha_inscripcion: new Date()
            })

            return res.status(201).json({
                mensaje: "Te uniste al aula correctamente",
                aula: aulaEncontrada
            })
        } catch (error) {
            console.log("Error al unirse al aula:", error)
            return res.status(500).json({
                mensaje: "Error al unirse al aula",
                error: error.message
            })
        }
    }
}

module.exports = AulaController