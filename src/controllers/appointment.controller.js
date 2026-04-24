const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const User = require('../models/User');

// Crear cita
exports.create = async (req, res) => {
  try {
    const { servicio, fecha, hora, notas } = req.body;

    // Verificar que el servicio existe
    const serviceExists = await Service.findById(servicio);
    if (!serviceExists) {
      return res.status(404).json({ msg: 'Servicio no encontrado' });
    }

    // Verificar que no haya otra cita en la misma fecha y hora
    const citaExiste = await Appointment.findOne({ fecha, hora, estado: { $ne: 'cancelada' } });
    if (citaExiste) {
      return res.status(400).json({ msg: 'Ya existe una cita en esa fecha y hora' });
    }

    const appointment = await Appointment.create({
      cliente: req.user.id,
      servicio,
      fecha,
      hora,
      notas
    });

    // Poblar los datos del cliente y servicio en la respuesta
    const populated = await Appointment.findById(appointment._id)
      .populate('cliente', 'nombre email')
      .populate('servicio', 'nombre precio duracion');

    res.status(201).json({ msg: 'Cita creada exitosamente', cita: populated });
  } catch (err) {
    res.status(500).json({ msg: 'Error al crear cita', error: err.message });
  }
};

// Obtener todas las citas (admin)
exports.getAll = async (req, res) => {
  try {
    const citas = await Appointment.find()
      .populate('cliente', 'nombre email')
      .populate('servicio', 'nombre precio duracion')
      .sort({ fecha: 1 });
    res.json(citas);
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener citas', error: err.message });
  }
};

// Obtener citas del cliente logueado
exports.getMyCitas = async (req, res) => {
  try {
    const citas = await Appointment.find({ cliente: req.user.id })
      .populate('servicio', 'nombre precio duracion')
      .sort({ fecha: 1 });
    res.json(citas);
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener tus citas', error: err.message });
  }
};

// Actualizar estado de cita
exports.updateEstado = async (req, res) => {
  try {
    const { estado } = req.body;
    const validEstados = ['pendiente', 'confirmada', 'cancelada', 'completada'];

    if (!validEstados.includes(estado)) {
      return res.status(400).json({ msg: 'Estado no válido' });
    }

    const cita = await Appointment.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true }
    )
      .populate('cliente', 'nombre email')
      .populate('servicio', 'nombre precio duracion');

    if (!cita) return res.status(404).json({ msg: 'Cita no encontrada' });

    res.json({ msg: 'Estado actualizado', cita });
  } catch (err) {
    res.status(500).json({ msg: 'Error al actualizar cita', error: err.message });
  }
};

// Cancelar cita (el cliente cancela la suya)
exports.cancel = async (req, res) => {
  try {
    const cita = await Appointment.findOne({
      _id: req.params.id,
      cliente: req.user.id
    });

    if (!cita) return res.status(404).json({ msg: 'Cita no encontrada' });
    if (cita.estado === 'completada') {
      return res.status(400).json({ msg: 'No puedes cancelar una cita completada' });
    }

    cita.estado = 'cancelada';
    await cita.save();

    res.json({ msg: 'Cita cancelada exitosamente', cita });
  } catch (err) {
    res.status(500).json({ msg: 'Error al cancelar cita', error: err.message });
  }
};

// Eliminar cita (admin)
exports.remove = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Cita eliminada' });
  } catch (err) {
    res.status(500).json({ msg: 'Error al eliminar cita', error: err.message });
  }
};