import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, getDishes, createDish, updateDish, deleteDish } from '../api';

export default function ManageDishes() {
  const [categories, setCategories] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '', category: '', available: true });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [catRes, dishRes] = await Promise.all([getCategories(), getDishes()]);
    setCategories(catRes.data);
    setDishes(dishRes.data);
    if (catRes.data.length > 0 && !form.category) {
      setForm(f => ({ ...f, category: catRes.data[0]._id }));
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) {
        await updateDish(editing, form);
        setEditing(null);
      } else {
        await createDish(form);
      }
      setForm({ name: '', description: '', price: '', image: '', category: categories[0]?._id || '', available: true });
      fetchData();
    } catch {
      console.error('Erreur');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (dish) => {
    setEditing(dish._id);
    setForm({
      name: dish.name,
      description: dish.description || '',
      price: dish.price,
      image: dish.image || '',
      category: dish.category?._id || '',
      available: dish.available,
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce plat ?')) return;
    await deleteDish(id);
    fetchData();
  };

  return (
    <main className="bg-gray-950 min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-white text-2xl font-bold">🍽️ Gestion des plats</h1>
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-amber-400 text-sm uppercase tracking-wide">
            ← Retour
          </Link>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 p-6 mb-10 space-y-4">
          <h2 className="text-white font-semibold mb-2">{editing ? 'Modifier le plat' : 'Ajouter un plat'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nom du plat" required
              className="bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400" />
            <input name="price" value={form.price} onChange={handleChange} placeholder="Prix (€)" type="number" required
              className="bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400" />
            <input name="image" value={form.image} onChange={handleChange} placeholder="URL de l'image"
              className="bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400" />
            <select name="category" value={form.category} onChange={handleChange} required
              className="bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400">
              {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
            </select>
          </div>
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" rows="3"
            className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400 resize-none" />
          <div className="flex items-center gap-2">
            <input type="checkbox" name="available" checked={form.available} onChange={handleChange} id="available" />
            <label htmlFor="available" className="text-gray-400 text-sm">Disponible</label>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={loading}
              className="bg-amber-400 text-black px-6 py-2 font-semibold uppercase tracking-wide hover:bg-amber-300 transition-colors disabled:opacity-50">
              {loading ? '...' : editing ? 'Modifier' : 'Ajouter'}
            </button>
            {editing && (
              <button type="button" onClick={() => { setEditing(null); setForm({ name: '', description: '', price: '', image: '', category: categories[0]?._id || '', available: true }); }}
                className="border border-gray-600 text-gray-400 px-6 py-2 text-sm uppercase hover:border-red-400 hover:text-red-400 transition-colors">
                Annuler
              </button>
            )}
          </div>
        </form>

        {/* Liste des plats */}
        <div className="space-y-3">
          {dishes.map(dish => (
            <div key={dish._id} className="bg-gray-900 border border-gray-800 px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold">{dish.name} <span className="text-amber-400 ml-2">{dish.price}€</span></p>
                <p className="text-gray-400 text-sm">{dish.category?.name} {!dish.available && <span className="text-red-400 ml-2">Indisponible</span>}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => handleEdit(dish)} className="text-gray-400 hover:text-amber-400 text-sm uppercase tracking-wide transition-colors">Modifier</button>
                <button onClick={() => handleDelete(dish._id)} className="text-gray-400 hover:text-red-400 text-sm uppercase tracking-wide transition-colors">Supprimer</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}