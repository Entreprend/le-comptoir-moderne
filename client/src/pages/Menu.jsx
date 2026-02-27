import { useState, useEffect } from 'react';
import { getCategories, getDishes } from '../api';

export default function Menu() {
  const [categories, setCategories] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, dishRes] = await Promise.all([getCategories(), getDishes()]);
        setCategories(catRes.data);
        setDishes(dishRes.data);
        if (catRes.data.length > 0) setActiveCategory(catRes.data[0]._id);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredDishes = dishes.filter(d => d.category?._id === activeCategory);

  return (
    <main className="bg-gray-950 min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Découvrez</p>
          <h1 className="text-white text-4xl md:text-5xl font-bold">Notre Carte</h1>
          <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-4" />
        </div>

        {loading ? (
          <p className="text-center text-gray-400">Chargement...</p>
        ) : categories.length === 0 ? (
          <p className="text-center text-gray-400">Aucun plat disponible pour le moment.</p>
        ) : (
          <>
            {/* Onglets catégories */}
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {categories.map(cat => (
                <button
                  key={cat._id}
                  onClick={() => setActiveCategory(cat._id)}
                  className={`px-8 py-2.5 uppercase tracking-widest text-xs font-semibold transition-all ${
                    activeCategory === cat._id
                      ? 'bg-amber-400 text-black'
                      : 'border border-gray-600 text-gray-400 hover:border-amber-400 hover:text-amber-400'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Grille des plats en cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDishes.length === 0 ? (
                <p className="text-gray-400 col-span-3 text-center">Aucun plat dans cette catégorie.</p>
              ) : (
                filteredDishes.map(dish => (
                  <div key={dish._id} className="bg-gray-900 group overflow-hidden">
                    
                    {/* Image */}
                    <div className="relative overflow-hidden h-56">
                      {dish.image ? (
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                          <span className="text-4xl">🍽️</span>
                        </div>
                      )}
                      {!dish.available && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="text-red-400 uppercase tracking-widest text-sm font-semibold">Indisponible</span>
                        </div>
                      )}
                      {/* Prix badge */}
                      <div className="absolute top-4 right-4 bg-amber-400 text-black font-bold px-3 py-1 text-sm">
                        {dish.price}€
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="p-5 border-t border-gray-800">
                      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-amber-400 transition-colors">
                        {dish.name}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {dish.description}
                      </p>
                    </div>

                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}