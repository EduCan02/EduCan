const mongoose = require('mongoose');

/**
 * Modelo de mascotas.
 *
 * Este esquema representa las mascotas registradas por los usuarios
 * para procesos de atencion, citas y servicios.
 */
const mascotaSchema = new mongoose.Schema(
  {
    // Nombre de la mascota.
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    // Tipo de animal (ejemplo: perro, gato).
    especie: {
      type: String,
      required: true,
      trim: true,
    },
    // Raza declarada por el propietario.
    raza: {
      type: String,
      trim: true,
    },
    // Edad aproximada de la mascota.
    edad: {
      type: Number,
      min: 0,
      default: 0,
    },
    // Referencia al usuario propietario dentro del sistema.
    propietario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mascota', mascotaSchema);
