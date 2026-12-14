const Usuarios = require("../models/modelsUsuario")

class DiagnosticoController {
    guardar = async (req, res) => {
        try {
            const { puntaje, total } = req.body

            if (puntaje === undefined || total === undefined) {
                return res.status(400).json({ mensaje: "Faltan datos del diagnóstico (puntaje y total)" })
            }

            const aciertos = Number(puntaje)
            const preguntas = Number(total)

            if (preguntas !== 10 || aciertos < 0 || aciertos > preguntas) {
                return res.status(400).json({ mensaje: "El puntaje del diagnóstico no es válido" })
            }

            // 0-3 aciertos = A1, 4-7 = A2, 8-10 = B1
            let nivel = "A1"
            if (aciertos >= 8) {
                nivel = "B1"
            } else if (aciertos >= 4) {
                nivel = "A2"
            }

            const idUsuario = req.usuario.idusuario || req.usuario.id
            const buscar = await Usuarios.findByPk(idUsuario)

            if (!buscar) {
                return res.status(404).json({ mensaje: "Usuario no encontrado" })
            }

            await buscar.update({ nivel_cefr: nivel })

            return res.status(200).json({
                mensaje: "Diagnóstico guardado correctamente",
                nivel: nivel
            })
        } catch (error) {
            console.log("Error al guardar diagnóstico:", error)
            return res.status(500).json({
                mensaje: "Error al guardar el diagnóstico",
                error: error.message
            })
        }
    }
}

module.exports = DiagnosticoController
