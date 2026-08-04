const mongoose = require('mongoose');

/**
 * Modelo de servicios.
 *
 * Este esquema define los servicios ofrecidos por la plataforma,
 * sus costos, duracion y categoria asociada.
 */
const servicioSchema = new mongoose.Schema(
  {
    // Nombre comercial del servicio.
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    // Descripcion funcional del servicio.
    descripcion: {
      type: String,
      trim: true,
    },
    // Valor monetario del servicio.
    precio: {
      type: Number,
      required: true,
      min: 0,
    },
    // Duracion estimada en minutos.
    duracionMinutos: {
      type: Number,
      required: true,
      min: 1,
    },
    // Categoria referenciada para clasificacion.
    categoria: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Categoria',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Servicio', servicioSchema);
