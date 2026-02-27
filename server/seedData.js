const mongoose = require('mongoose');
const Category = require('./models/Category');
const Dish = require('./models/Dish');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {

  // Catégories
  const categories = await Category.insertMany([
    { name: 'Entrées', order: 1 },
    { name: 'Plats', order: 2 },
    { name: 'Desserts', order: 3 },
  ]);

  const [entrees, plats, desserts] = categories;

  // Plats
  await Dish.insertMany([
    { name: 'Carpaccio de bœuf', description: 'Fines tranches de bœuf, roquette, parmesan et câpres.', price: 14, category: entrees._id, image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400' },
    { name: 'Soupe à l\'oignon', description: 'Soupe gratinée à l\'ancienne, croûtons et comté.', price: 11, category: entrees._id, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' },
    { name: 'Foie gras maison', description: 'Foie gras de canard, chutney de figues et brioche toastée.', price: 18, category: entrees._id, image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400' },
    { name: 'Filet de bœuf', description: 'Filet de bœuf Charolais, sauce au poivre et gratin dauphinois.', price: 32, category: plats._id, image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400' },
    { name: 'Saint-Jacques poêlées', description: 'Noix de Saint-Jacques, purée de céleri et émulsion au beurre blanc.', price: 28, category: plats._id, image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400' },
    { name: 'Magret de canard', description: 'Magret de canard rôti, sauce aux cerises et légumes de saison.', price: 26, category: plats._id, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' },
    { name: 'Crème brûlée', description: 'Crème brûlée à la vanille de Madagascar.', price: 9, category: desserts._id, image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400' },
    { name: 'Fondant au chocolat', description: 'Fondant coulant au chocolat noir, glace vanille maison.', price: 10, category: desserts._id, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400' },
    { name: 'Tarte Tatin', description: 'Tarte tatin aux pommes caramélisées, crème fraîche épaisse.', price: 9, category: desserts._id, image: 'https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=400' },
  ]);

  console.log('✅ Données insérées avec succès !');
  mongoose.disconnect();
});