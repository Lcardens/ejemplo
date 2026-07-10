// dotenv/config carga automaticamente las variables del archivo .env
import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 3000;

/**
 * Punto de entrada de la aplicacion.
 * 1) Conecta a MongoDB.
 * 2) Crea la app de Express.
 * 3) Levanta el servidor en el puerto configurado.
 */
async function start() {
  try {
    await connectDB();
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  }
}

start();
