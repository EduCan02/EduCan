const mongoose = require('mongoose');

/**
 * Modelo de productos.
 *
 * Este esquema almacena los productos ofrecidos por la plataforma,
 * incluyendo datos comerciales y control de inventario.
 */
const productoSchema = new mongoose.Schema({
  // Nombre principal del producto para listados y busquedas.
  nombre: {
    type: String,
    required: true,
  },
  // Descripcion corta o detallada del producto.
  descripcion: {
    type: String,
  },
  // Precio de venta del producto.
  precio: {
    type: Number,
    required: true,
  },
  // Ruta o URL de imagen asociada al producto.
  imagen: {
    type: String,
  },
  // Existencias disponibles para la venta.
  stock: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

module.exports = mongoose.model('Producto', productoSchema);
