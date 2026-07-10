import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';

/**
 * Aqui se configura la aplicacion de Express:
 * los middlewares globales y las rutas.
 */
export function createApp() {
  const app = express();

  // --- Middlewares globales ---
  app.use(cors()); // permite peticiones desde otros dominios (el frontend)
  app.use(express.json()); // permite leer JSON del body de las peticiones

  // --- Ruta de prueba (healthcheck) ---
  // Sirve para comprobar rapido que el servidor esta vivo.
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // --- Rutas de autenticacion ---
  // Todo lo que empiece con /api/auth se maneja en auth.routes.js
  app.use('/api/auth', authRoutes);

  // --- Ruta no encontrada (404) ---
  app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
  });

  return app;
}
