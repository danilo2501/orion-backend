const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  nombre:      { type: String, required: true },
  descripcion: { type: String },
  precio:      { type: Number, required: true },
  duracion:    { type: Number, required: true } // minutos
}, { timestamps: true });

module.exports = mongoose.model('Service', ServiceSchema);