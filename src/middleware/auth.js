import jwt from 'jsonwebtoken';

/**
 * Middleware para proteger rutas privadas.
 *
 * Un "middleware" es una funcion que se ejecuta ANTES del controlador.
 * Aqui revisamos que la peticion traiga un token valido.
 *
 * El cliente debe enviar el token en el header:
 *    Authorization: Bearer <token>
 *
 * Si el token es valido, guardamos los datos del usuario en req.user
 * y dejamos continuar con next(). Si no, respondemos 401 (no autorizado).
 */
export function requireAuth(req, res, next) {
  // El header luce asi: "Bearer eyJhbGciOi..."  -> nos quedamos con la 2da parte
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No se envio el token' });
  }

  try {
    // verify lanza un error si el token es invalido o ya expiro
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // payload contiene { id, ... } que guardamos al firmar
    next();
  } catch {
    return res.status(401).json({ message: 'Token invalido o expirado' });
  }
}
