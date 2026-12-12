let express = require('express');
let cors = require('cors');
require('dotenv').config();

let conexion = require('./src/db/db');
let capacidadRoutes = require('./src/routes/CapacidadRoutes');
let pasoRoutes = require('./src/routes/PasoRoutes');
let terminoRoutes = require('./src/routes/TerminoRoutes');
let PORT = process.env.PORT;

let app = express();
app.use(express.json());
app.use(cors());

app.use('/api', capacidadRoutes);
app.use('/api', pasoRoutes);
app.use('/api', terminoRoutes);

conexion.authenticate()
    .then(() => console.log('Base de datos conectada'))
    .catch((error) => console.log('Error de conexión: ' + error.message));

app.listen(PORT, () => {
    console.log('Servidor inicializado ' + PORT);
});
