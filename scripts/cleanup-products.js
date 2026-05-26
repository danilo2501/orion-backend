require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../src/models/Product');

const apply = process.argv.includes('--apply');

const canonicalProducts = [
  {
    nombre: 'Pomada cabello',
    aliases: ['Pomada cabello', 'Pomada para cabello'],
    descripcion: 'Pomada para dar volumen',
    precio: 25000,
    stock: 20,
    imagen: 'pomada.jpg'
  },
  {
    nombre: 'Shampoo profesional',
    aliases: ['Shampoo profesional'],
    descripcion: 'Shampoo para cabello seco y danado',
    precio: 35000,
    stock: 20,
    imagen: 'shampoo.jpg'
  },
  {
    nombre: 'Acondicionador profesional',
    aliases: ['Acondicionador profesional'],
    descripcion: 'Acondicionador hidratante para todo tipo de cabello',
    precio: 30000,
    stock: 15,
    imagen: 'acondicionador.jpg'
  },
  {
    nombre: 'Cera para cabello',
    aliases: ['Cera para cabello'],
    descripcion: 'Cera moldeadora de fijacion fuerte',
    precio: 28000,
    stock: 25,
    imagen: 'cera.jpg'
  },
  {
    nombre: 'Aceite para barba',
    aliases: ['Aceite para barba'],
    descripcion: 'Aceite nutritivo para barba suave y brillante',
    precio: 22000,
    stock: 18,
    imagen: 'aceite_barba.jpg'
  },
  {
    nombre: 'Locion para barba',
    aliases: ['Locion para barba'],
    descripcion: 'Locion para barba',
    precio: 27000,
    stock: 20,
    imagen: 'locion_barba.jpg'
  },
  {
    nombre: 'Tinte cejas',
    aliases: ['Tinte cejas'],
    descripcion: 'Tinte para las cejas',
    precio: 20000,
    stock: 17,
    imagen: 'tinte_cejas.jpg'
  },
  {
    nombre: 'Tinte cabello',
    aliases: ['Tinte cabello'],
    descripcion: 'Tinte para el cabello',
    precio: 30000,
    stock: 11,
    imagen: 'tinte_cabello.jpg'
  },
  {
    nombre: 'Minoxidil',
    aliases: ['Minoxidil'],
    descripcion: 'Para crecer la barba y el cabello',
    precio: 32000,
    stock: 10,
    imagen: 'minoxidil.jpg'
  }
];

const cleanProducts = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  let totalToDelete = 0;

  for (const productConfig of canonicalProducts) {
    const products = await Product.find({ nombre: { $in: productConfig.aliases } })
      .sort({ createdAt: 1, _id: 1 });

    if (!products.length) {
      if (apply) {
        await Product.create({
          nombre: productConfig.nombre,
          descripcion: productConfig.descripcion,
          precio: productConfig.precio,
          stock: productConfig.stock,
          imagen: productConfig.imagen
        });
      }

      console.log(`${productConfig.nombre}: no existia, ${apply ? 'creado' : 'se crearia'}`);
      continue;
    }

    const keeper = products.find((product) => product.nombre === productConfig.nombre) || products[0];
    const duplicates = products.filter((product) => !product._id.equals(keeper._id));

    totalToDelete += duplicates.length;
    console.log(`${productConfig.nombre}: mantener ${keeper._id}, borrar ${duplicates.length}`);

    if (apply) {
      await Product.findByIdAndUpdate(keeper._id, {
        nombre: productConfig.nombre,
        descripcion: productConfig.descripcion,
        precio: productConfig.precio,
        stock: productConfig.stock,
        imagen: productConfig.imagen
      });

      if (duplicates.length) {
        await Product.deleteMany({ _id: { $in: duplicates.map((product) => product._id) } });
      }
    }
  }

  if (apply) {
    await Product.collection.createIndex({ nombre: 1 }, { unique: true });
  }

  console.log(apply
    ? `Limpieza aplicada. Productos borrados: ${totalToDelete}`
    : `Simulacion completa. Productos que se borrarian: ${totalToDelete}`
  );

  await mongoose.disconnect();
};

cleanProducts().catch(async (error) => {
  console.error('Error limpiando productos:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
