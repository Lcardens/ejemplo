import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

/**
 * Crea un token JWT firmado con el id del usuario.
 * El token viaja al cliente y sirve como "credencial" para rutas privadas.
 */
function crearToken(user) {
  return jwt.sign(
    { id: user._id }, // datos que guardamos dentro del token (payload)
    process.env.JWT_SECRET, // secreto para firmar (esta en el .env)
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' } // caduca en 1 dia
  );
}

/**
 * POST /api/auth/register
 * Registra un usuario nuevo.
 */
export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    // Validacion simple: los tres campos son obligatorios
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Faltan datos: name, email y password' });
    }

    // Revisamos que el email no este ya registrado
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(409).json({ message: 'El email ya esta registrado' });
    }

    // La contrasena se hashea sola gracias al hook 'pre save' del modelo
    const user = await User.create({ name, email, password });
    const token = crearToken(user);

    // Nunca devolvemos la contrasena al cliente
    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar', error: error.message });
  }
}

/**
 * POST /api/auth/login
 * Inicia sesion y devuelve un token.
 */
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Faltan datos: email y password' });
    }

    // Buscamos el usuario por email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    // Comparamos la contrasena enviada contra la hasheada en la BD
    const passwordOk = await user.comparePassword(password);
    if (!passwordOk) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    const token = crearToken(user);
    res.json({
      user: { id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesion', error: error.message });
  }
}

/**
 * GET /api/auth/me
 * Devuelve el usuario autenticado. Es una RUTA PRIVADA:
 * solo funciona si se envia un token valido (ver requireAuth).
 */
export async function me(req, res) {
  // req.user.id lo puso el middleware requireAuth al verificar el token
  const user = await User.findById(req.user.id).select('-password');
  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }
  res.json({ user });
}
