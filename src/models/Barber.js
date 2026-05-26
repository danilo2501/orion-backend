const mongoose = require('mongoose');

const BarberSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  rol: {
    type: String,
    default: 'barbero'
  },
  activo: {
    type: Boolean,
    default: true
  },
  horaInicio: {
    type: String,
    default: '08:00'
  },
  horaFin: {
    type: String,
    default: '18:00'
  },
  grupoAlmuerzo: {
    type: String,
    enum: ['A', 'B', 'C'],
    required: true
  },
  horaAlmuerzoPersonalizada: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Barber', BarberSchema);
