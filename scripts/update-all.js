require('dotenv').config();
const connectDB = require('../src/config/db');
const Product = require('../src/models/Product');
const Service = require('../src/models/Service');

const products = [
  {
    nombre: 'Pomada cabello',
    descripcion: 'Pomada para dar volumen',
    precio: 25000,
    stock: 20,
    imagen: 'pomada.jpg'
  },
  {
    nombre: 'Shampoo profesional',
    descripcion: 'Shampoo para cabello seco y danado',
    precio: 35000,
    stock: 20,
    imagen: 'shampoo.jpg'
  },
  {
    nombre: 'Acondicionador profesional',
    descripcion: 'Acondicionador hidratante para todo tipo de cabello',
    precio: 30000,
    stock: 15,
    imagen: 'acondicionador.jpg'
  },
  {
    nombre: 'Cera para cabello',
    descripcion: 'Cera moldeadora de fijacion fuerte',
    precio: 28000,
    stock: 25,
    imagen: 'cera.jpg'
  },
  {
    nombre: 'Aceite para barba',
    descripcion: 'Aceite nutritivo para barba suave y brillante',
    precio: 22000,
    stock: 18,
    imagen: 'aceite_barba.jpg'
  },
  {
    nombre: 'Locion para barba',
    descripcion: 'Locion para barba',
    precio: 27000,
    stock: 20,
    imagen: 'locion_barba.jpg'
  },
  {
    nombre: 'Tinte cejas',
    descripcion: 'Tinte para las cejas',
    precio: 20000,
    stock: 17,
    imagen: 'tinte_cejas.jpg'
  },
  {
    nombre: 'Tinte cabello',
    descripcion: 'Tinte para el cabello',
    precio: 30000,
    stock: 11,
    imagen: 'tinte_cabello.jpg'
  },
  {
    nombre: 'Minoxidil',
    descripcion: 'Para crecer la barba y el cabello',
    precio: 32000,
    stock: 10,
    imagen: 'minoxidil.jpg'
  }
];

const services = [
  {
    nombre: 'Peinado',
    descripcion: 'Peinado personalizado para eventos especiales.',
    precio: 80,
    duracion: 45
  },
  {
    nombre: 'Coloracion',
    descripcion: 'Coloracion y tratamiento de cabello.',
    precio: 200,
    duracion: 90
  }
];

const upsertItems = async (Model, items, key = 'nombre') => {
  for (const item of items) {
    await Model.findOneAndUpdate(
      { [key]: item[key] },
      item,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }
};

const run = async () => {
  try {
    await connectDB();
    console.log('Actualizando datos...');

    await upsertItems(Product, products);
    await upsertItems(Service, services);

    console.log('Actualizacion completa.');
    process.exit(0);
  } catch (error) {
    console.error('Error en el script de actualizacion:', error);
    process.exit(1);
  }
};

run();
