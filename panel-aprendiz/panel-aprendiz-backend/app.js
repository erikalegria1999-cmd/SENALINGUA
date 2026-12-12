let express = require('express');
let cors = require('cors');
require('dotenv').config();

let conexion = require('./src/db/db');
let usuarioRoutes = require('./src/routes/UsuarioRoutes');
let aulaRoutes = require('./src/routes/AulaRoutes');
let progresoRoutes = require('./src/routes/ProgresoRoutes');
let PORT = process.env.PORT;

let app = express();
app.use(express.json());
app.use(cors());

app.use('/api', usuarioRoutes);
app.use('/api', aulaRoutes);
app.use('/api', progresoRoutes);

conexion.authenticate()
    .then(() => console.log('Base de datos conectada'))
    .catch((error) => console.log('Error de conexión: ' + error.message));

app.listen(PORT, () => {
    console.log('Servidor inicializado ' + PORT);
});