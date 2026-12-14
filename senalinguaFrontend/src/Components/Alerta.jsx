import Swal from "sweetalert2"

export function alertaExito(titulo, texto = "") {
    return Swal.fire({
        icon: "success",
        title: titulo,
        text: texto,
        background: "#fcfdfb",
        color: "#2c554e",
        confirmButtonColor: "#13ab5b",
        confirmButtonText: "Aceptar"
    })
}

export function alertaError(titulo, texto = "") {
    return Swal.fire({
        icon: "error",
        title: titulo,
        text: texto,
        background: "#fcfdfb",
        color: "#2c554e",
        confirmButtonColor: "#dc8100",
        confirmButtonText: "Entendido"
    })
}