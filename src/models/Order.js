const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  productos: [
    {
      productoId: mongoose.Schema.Types.ObjectId,
      nombre: String,
      precio: Number,
      cantidad: Number
    }
  ],
  total: {
    type: Number,
    required: true
  },
  metodoPago: {
    type: String,
    enum: ['efectivo', 'tarjeta', 'nequi', 'daviplata', 'transferencia'],
    required: true
  },
  estado: {
    type: String,
    enum: ['pendiente', 'confirmado', 'entregado', 'cancelado'],
    default: 'pendiente'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
