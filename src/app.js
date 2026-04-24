require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const connectDB  = require('./config/db');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth',     require('./routes/auth.routes'));
app.use('/api/services', require('./routes/service.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/appointments', require('./routes/appointment.routes'));

app.get('/', (req, res) => res.json({ msg: '🪒 Orion API corriendo' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));