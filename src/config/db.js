import mongoose from 'mongoose';

/**
 * Conecta la aplicacion a MongoDB.
 *
 * La cadena de conexion se lee de la variable de entorno MONGODB_URI
 * (definida en el archivo .env). Cada estudiante pone aqui SU propia
 * cadena, por ejemplo la de MongoDB Atlas o una local.
 *
 * Si la conexion falla, cortamos el proceso: sin base de datos la
 * aplicacion no tiene sentido.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('Falta la variable MONGODB_URI en el archivo .env');
  }

  await mongoose.connect(uri);
  console.log('MongoDB conectado');
}
