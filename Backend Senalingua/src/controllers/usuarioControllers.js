const Usuarios = require("../models/modelsUsuario")
const bcrypt = require("bcrypt")

class UsuarioControllers{
    GuardarUsuario= async(req,res)=>{
        let{nombre,apellido,correo,contraseña,id_rol,fecha_registro}=req.body
        if(!nombre || !apellido || !correo || !contraseña || !id_rol || !fecha_registro){
            return res.json({
                mensaje: "Todos los campos son obligatorios"
            })
        }
        const existeCorreo = await Usuarios.findOne({where: {correo}})
        if(existeCorreo){
            return res.json({
                mensaje: "El correo ya esta registrado"
            })
        }
        const passwordEncriptada = await bcrypt.hash(contraseña, 10)
        const resultado = await Usuarios.create({
            nombre,
            apellido,
            correo,
            contraseña: passwordEncriptada,
            id_rol,
            fecha_registro
        })
        return res.json({
            mensaje: "usuario registrado correctamente",
            resultado:{
                id:resultado.id,
                nombre: resultado.nombre,
                correo: resultado.correo
            }
        })
    }//GuardarUsuario

    VerUsuario = async(req,res)=>{
        let respuesta = await Usuarios.findAll({
            attributes:{exclude: ["contraseña"]}
        })
        return res.json({
            respuesta
        })
    }//ver
    BuscarId= async(req,res)=>{
        const {id}= req.params 
        let buscar = await Usuarios.findByPk(id,{
            attributes:{exclude: ["contraseña"]}
        })
        if(!buscar){
            return res.json({
                mensaje: "Usuario no encontrado"
            })
        }
        return res.json({
            resultado: buscar
        })
    }//BuscarId

    ActualizarUsuario= async(req,res)=>{
        const {id}=req.params
        const {nombre,apellido,correo,contraseña}=req.body
        let buscar = await Usuarios.findByPk(id)
        if(!buscar){
            return res.json({
                mensaje: "usuario no encontrado"
            })
        }
        const datosActualizados ={
            nombre: nombre ?? buscar.nombre,
            apellido: apellido ?? buscar.apellido,
            correo: correo ?? buscar.correo,
            contraseña: contraseña ?? buscar.contraseña
        }
        if(contraseña){
            datosActualizados.contraseña = await bcrypt.hash(contraseña,10)
        }
        await buscar.update(datosActualizados)
        return res.json({
            mensaje: "Usuario Actualizado Correctamente",
            resultado: {
                id: buscar.id,
                nombre: buscar.nombre,
                correo: buscar.correo
            }
        })
    }//ActualizarUsuario
    EliminarUsuario = async(req,res)=>{
        const {id}=req.params
        let buscar = await Usuarios.findByPk(id)
        if(!buscar){
            return res.json({
                mensaje: "Usuario no encontrado"
            })
            
        }
        await buscar.destroy()
            return res.json({
                mensaje: "usuario eliminado"
            })
    }//EliminarUsuario

}

module.exports = UsuarioControllers