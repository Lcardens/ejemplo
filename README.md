# Base con Autenticación (Node 22 + Express + MongoDB + JWT)

Proyecto **base** y sencillo para aprender a construir una API con
**autenticación por JWT**. Está pensado como punto de partida para
estudiantes: código corto, ordenado y **comentado paso a paso**.

Incluye lo mínimo necesario:

- Registro de usuarios (`/register`)
- Inicio de sesión (`/login`)
- Ruta privada protegida con token (`/me`)
- Contraseñas encriptadas con **bcrypt**
- Tokens firmados con **JWT**

---

## Requisitos

- [Node.js 22 o superior](https://nodejs.org/)
- Una base de datos MongoDB. Dos opciones:
  - **Local**: tener MongoDB instalado en tu máquina.
  - **En la nube (recomendado)**: crear un clúster gratis en
    [MongoDB Atlas](https://www.mongodb.com/atlas) y copiar tu cadena de conexión.

---

## Instalación paso a paso

```bash
# 1. Clona el repositorio
git clone <URL-DEL-REPO>
cd base-con-autenticacion

# 2. Instala las dependencias
npm install

# 3. Crea tu archivo de variables de entorno a partir del ejemplo
cp .env.example .env

# 4. Abre el archivo .env y pon TU cadena de conexión a MongoDB
#    y un secreto para el JWT (ver más abajo).

# 5. Arranca el servidor
npm run dev     # modo desarrollo (se reinicia solo al guardar)
# o
npm start       # modo normal
```

Si todo salió bien verás en la consola:

```
MongoDB conectado
Servidor escuchando en http://localhost:3000
```

---

## Variables de entorno (`.env`)

El archivo `.env` guarda tus datos secretos y **no se sube a GitHub**.
Cópialo desde `.env.example` y complétalo:

| Variable         | Qué es                                             | Ejemplo                                          |
| ---------------- | -------------------------------------------------- | ------------------------------------------------ |
| `PORT`           | Puerto del servidor                                | `3000`                                           |
| `MONGODB_URI`    | Tu cadena de conexión a MongoDB                    | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET`     | Secreto para firmar los tokens (largo y aleatorio) | `un_texto_muy_largo_y_secreto`                   |
| `JWT_EXPIRES_IN` | Cuánto dura el token                               | `1d` (1 día)                                     |

> **Importante:** cada estudiante debe poner su **propia** `MONGODB_URI`.

---

## Endpoints de la API

Base URL: `http://localhost:3000`

### 1. Registrar usuario — `POST /api/auth/register`

Body (JSON):

```json
{
  "name": "Ana Perez",
  "email": "ana@correo.com",
  "password": "123456"
}
```

Respuesta (`201`):

```json
{
  "user": { "id": "665...", "name": "Ana Perez", "email": "ana@correo.com" },
  "token": "eyJhbGciOi..."
}
```

### 2. Iniciar sesión — `POST /api/auth/login`

Body (JSON):

```json
{
  "email": "ana@correo.com",
  "password": "123456"
}
```

Respuesta (`200`): el mismo formato de arriba, con un `token` nuevo.

### 3. Ver mi perfil — `GET /api/auth/me` 🔒 (ruta privada)

Debes enviar el token en el header:

```
Authorization: Bearer <tu-token>
```

Respuesta (`200`):

```json
{
  "user": { "_id": "665...", "name": "Ana Perez", "email": "ana@correo.com" }
}
```

### Extra: comprobar que el servidor vive — `GET /api/health`

```json
{ "status": "ok" }
```

---

## Probar rápido con cURL

```bash
# Registrar
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","email":"ana@correo.com","password":"123456"}'

# Iniciar sesión (guarda el token que devuelve)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@correo.com","password":"123456"}'

# Ver perfil (reemplaza TOKEN por el que recibiste)
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

---

## Estructura del proyecto

```
src/
├── server.js                  # Arranca todo: conecta a Mongo y levanta el servidor
├── app.js                     # Configura Express (middlewares y rutas)
├── config/
│   └── db.js                  # Conexión a MongoDB
├── models/
│   └── user.model.js          # Modelo de Usuario (+ hash de contraseña)
├── controllers/
│   └── auth.controller.js     # Lógica de register / login / me
├── routes/
│   └── auth.routes.js         # Define las URLs de autenticación
└── middleware/
    └── auth.js                # Verifica el token en rutas privadas
```

### ¿Cómo fluye una petición?

```
Cliente  ->  app.js  ->  auth.routes.js  ->  (auth.js si es privada)  ->  auth.controller.js  ->  MongoDB
```

---

## ¿Cómo funciona la autenticación con JWT? (resumen)

1. El usuario se **registra** o hace **login**.
2. El servidor crea un **token** firmado con `JWT_SECRET` y se lo devuelve.
3. El cliente guarda ese token y lo envía en cada petición privada dentro del
   header `Authorization: Bearer <token>`.
4. El middleware `requireAuth` **verifica** el token. Si es válido, deja pasar;
   si no, responde `401 No autorizado`.

Las contraseñas **nunca** se guardan en texto plano: se encriptan con `bcrypt`
antes de guardarlas, y al iniciar sesión se comparan de forma segura.

---

## Ideas para seguir practicando

- Agregar un campo `role` (usuario/admin) y una ruta solo para admins.
- Crear un CRUD de otra entidad (ej: tareas) protegido con `requireAuth`.
- Validar datos con una librería como `zod` o `express-validator`.
- Agregar un endpoint de "cambiar contraseña".

---

## Licencia

MIT — úsalo libremente para aprender y enseñar.
