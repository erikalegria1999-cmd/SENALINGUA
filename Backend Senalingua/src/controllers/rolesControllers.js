const Roles = require("../models/modalsRoles")

class RolesControllers {
    GuardarRol = async (req, res) => {
        try {
            const { nombrerol } = req.body
            if (!nombrerol || !nombrerol.trim()) {
                return res.status(400).json({
                    mensaje: "El nombre es obligatorio"
                })
            }
            const resultado = await Roles.create({
                nombrerol: nombrerol.trim()
            })
            return res.status(201).json({
                mensaje: "Rol Registrado",
                resultado
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al guardar rol",
                error: error.message
            })
        }
    }

    VerRol = async (req, res) => {
        try {
            const resultado = await Roles.findAll()
            return res.status(200).json({
                resultado
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al listar roles",
                error: error.message
            })
        }
    }

    BuscarId = async (req, res) => {
        try {
            const { id } = req.params
            const buscar = await Roles.findByPk(id)
            if (!buscar) {
                return res.status(404).json({
                    mensaje: "Rol no encontrado"
                })
            }
            return res.status(200).json({
                resultado: buscar
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al buscar rol",
                error: error.message
            })
        }
    }

    ActualizarRol = async (req, res) => {
        try {
            const { id } = req.params
            const { nombrerol } = req.body
            const buscar = await Roles.findByPk(id)
            if (!buscar) {
                return res.status(404).json({
                    mensaje: "Rol no encontrado"
                })
            }
            await buscar.update({
                nombrerol: nombrerol ? nombrerol.trim() : buscar.nombrerol
            })
            return res.status(200).json({
                mensaje: "Rol Actualizado",
                resultado: buscar
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar rol",
                error: error.message
            })
        }
    }

    EliminarRol = async (req, res) => {
        try {
            const { id } = req.params
            const buscar = await Roles.findByPk(id)
            if (!buscar) {
                return res.status(404).json({
                    mensaje: "Rol no encontrado"
                })
            }
            await buscar.destroy()
            return res.status(200).json({
                mensaje: "Rol Eliminado Correctamente"
            })
        } catch (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar rol",
                error: error.message
            })
        }
    }
}

module.exports = RolesControllers