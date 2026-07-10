import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Modelo de Usuario.
 *
 * Un "schema" describe como se ve un documento en la coleccion de MongoDB.
 * Aqui cada usuario tiene: nombre, email (unico) y contrasena.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, // quita espacios al inicio y al final
    },
    email: {
      type: String,
      required: true,
      unique: true, // no puede haber dos usuarios con el mismo email
      lowercase: true, // guarda el email siempre en minusculas
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
  {
    // Agrega automaticamente los campos createdAt y updatedAt
    timestamps: true,
  }
);

/**
 * Antes de guardar un usuario, encriptamos (hasheamos) su contrasena.
 * Nunca guardamos la contrasena en texto plano.
 *
 * El "if" evita volver a hashear si la contrasena no cambio
 * (por ejemplo cuando se actualiza solo el nombre).
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

/**
 * Metodo de ayuda para comparar la contrasena que envia el usuario
 * al iniciar sesion contra la contrasena hasheada guardada en la BD.
 */
userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

export const User = mongoose.model('User', userSchema);
