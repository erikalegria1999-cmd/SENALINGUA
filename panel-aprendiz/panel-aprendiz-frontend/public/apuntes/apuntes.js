// Mis apuntes: guarda términos en localStorage y los muestra con el DOM

let apuntes = [];

let entrada = document.getElementById('entrada');
let botonAgregar = document.getElementById('botonAgregar');
let listaApuntes = document.getElementById('listaApuntes');
let contador = document.getElementById('contador');

// Lee los apuntes guardados en localStorage (si no hay, la lista queda vacía)
function cargarApuntes() {
    let guardados = localStorage.getItem('apuntes');
    if (guardados) {
        apuntes = JSON.parse(guardados);
    }
}

function guardarApuntes() {
    localStorage.setItem('apuntes', JSON.stringify(apuntes));
}

// Crea un elemento de la lista con createElement y lo agrega con appendChild
function crearItem(texto, posicion) {
    let item = document.createElement('li');
    item.className = 'apunte';

    let nombre = document.createElement('span');
    nombre.textContent = texto;

    let botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'Eliminar';

    // Al hacer clic se pide confirmación antes de borrar
    botonBorrar.addEventListener('click', () => {
        borrarApunte(posicion);
    });

    item.appendChild(nombre);
    item.appendChild(botonBorrar);
    return item;
}

// Vuelve a dibujar toda la lista a partir del arreglo
function mostrarApuntes() {
    listaApuntes.innerHTML = '';

    for (let i = 0; i < apuntes.length; i++) {
        listaApuntes.appendChild(crearItem(apuntes[i], i));
    }

    contador.textContent = apuntes.length;
}

function agregarApunte() {
    let texto = entrada.value.trim();

    if (texto === '') {
        Swal.fire({ title: 'Atención', text: 'Escriba un término', icon: 'warning' });
        return;
    }

    apuntes.push(texto);
    guardarApuntes();
    mostrarApuntes();
    entrada.value = '';
    Swal.fire({ title: 'Guardado', text: 'El término se guardó en sus apuntes', icon: 'success' });
}

async function borrarApunte(posicion) {
    let confirmacion = await Swal.fire({
        title: '¿Eliminar el apunte?',
        text: apuntes[posicion],
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) {
        return;
    }

    apuntes.splice(posicion, 1);
    guardarApuntes();
    mostrarApuntes();
}

// Eventos: clic en el botón y tecla Enter en la caja de texto
botonAgregar.addEventListener('click', agregarApunte);

entrada.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') {
        agregarApunte();
    }
});

// Inicio de la página
cargarApuntes();
mostrarApuntes();
