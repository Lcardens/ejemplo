import { Router } from 'express';
import { register, login, me } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Rutas PUBLICAS: cualquiera puede llamarlas
router.post('/register', register); // crear cuenta
router.post('/login', login); // iniciar sesion

// Ruta PRIVADA: primero pasa por requireAuth (verifica el token)
router.get('/me', requireAuth, me); // ver mi perfil

export default router;
