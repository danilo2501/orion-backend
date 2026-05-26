const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  nombre:      { type: String, required: true, unique: true, trim: true },
  descripcion: { type: String },
  precio:      { type: Number, required: true },
  stock:       { type: Number, default: 0 },
  imagen:      { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
