const mongoose = require('mongoose');

/**
 * Modelo de citas.
 *
 * Este esquema almacena las reservas entre usuario, mascota y servicio,
 * incluyendo fecha programada, estado operativo y notas.
 */
const citaSchema = new mongoose.Schema(
  {
    // Usuario que agenda o administra la cita.
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
    // Mascota que recibira el servicio.
    mascota: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mascota',
      required: true,
    },
    // Servicio solicitado para la cita.
    servicio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Servicio',
      required: true,
    },
    // Fecha y hora programada para la atencion.
    fecha: {
      type: Date,
      required: true,
    },
    // Estado del flujo operativo de la cita.
    estado: {
      type: String,
      enum: ['pendiente', 'confirmada', 'cancelada', 'completada'],
      default: 'pendiente',
    },
    // Campo opcional para observaciones relevantes.
    notas: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cita', citaSchema);
