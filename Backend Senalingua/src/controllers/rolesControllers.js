const Roles = require("../models/modalsRoles")

class RolesControllers {
    GuardarRol = async (req, res) => {
        let { nombrerol } = req.body
        if (!nombrerol) {
            return res.json({
                mensaje: "El nombre es obligatorio"
            })
        }
        let resultado = await Roles.create({
            nombrerol
        })
        return res.json({
            mensaje: "Rol Registrado",
            resultado
        })
    }//GuardarRol
    VerRol = async(req,res)=>{
        let resultado= await Roles.FindAll()
        return res.json({
            mensaje: resultado
        })
    }//VerRol
    BuscarId = async(req,res)=>{
        const {id} = req.params
        let buscar = await Roles.FindByPk(id)
        if(!buscar){
            return res.json({
                mensaje: "rol no encontrado"
            })
        }
        return res.json({
            resultado: buscar
        })
    }//BuscarId
    ActualizarRol = async(req,res)=>{
        const {id}=req.params
        const{ nombrerol}=req.body
        let buscar = await Roles.FindByPk(id)
        if(!buscar){
            return res.json({
                mensaje: "rol no encontrado"
            })
        }
        await buscar.update({
            nombrerol
        })
        return res.json({
            mensaje: "Rol Actualizado",
            resultado: buscar
        })
    }//ActualizarRol
    EliminarRol = async(req,res)=>{
        const { id}= req.params
        const {nombrerol}=req.body
        let buscar = await Roles.FindByPk(id)
        if(!buscar){
            return res.json({
                mensaje: "Rol no encontrado"
            })
        }
        await buscar.destoy()
        return res.json({
            mensaje: "Rol Eliminado Correctamente"
        })
    }//EliminarRol
}
module.exports = RolesControllers