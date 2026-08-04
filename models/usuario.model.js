const mongoose = require('mongoose');

/**
 * Modelo de usuarios.
 *
 * Este esquema representa las cuentas que acceden al sistema.
 * Sus campos se centran en identidad, credenciales y rol.
 */
const usuarioSchema = new mongoose.Schema(
	{
		// Nombre visible del usuario en la plataforma.
		nombre: {
			type: String,
			required: true,
			trim: true,
		},
		// Correo unico que identifica la cuenta.
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		// Contrasena almacenada para autenticacion basica.
		password: {
			type: String,
			required: true,
			minlength: 4,
		},
		// Rol funcional para control de permisos.
		rol: {
			type: String,
			enum: ['usuario', 'admin'],
			default: 'usuario',
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Usuario', usuarioSchema);
