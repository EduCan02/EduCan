const mongoose = require('mongoose');

/**
 * Modelo de categorias.
 *
 * Este esquema organiza productos o servicios por clasificaciones
 * para facilitar filtros, agrupaciones y consultas de negocio.
 */
const categoriaSchema = new mongoose.Schema(
  {
    // Nombre unico de la categoria.
    nombre: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    // Descripcion opcional para ampliar el contexto de la categoria.
    descripcion: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Categoria', categoriaSchema);
