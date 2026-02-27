import { useState } from 'react';
import { createReservation } from '../api';

export default function Reservation() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', guests: 1, message: ''
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReservation(form);
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', date: '', guests: 1, message: '' });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-950 min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Réservation</p>
          <h1 className="text-white text-4xl md:text-5xl font-bold">Réserver une table</h1>
        </div>

        {success ? (
          <div className="bg-green-900/30 border border-green-500 text-green-400 p-6 text-center">
            <p className="text-xl font-semibold mb-2">Réservation confirmée ! 🎉</p>
            <p>Nous vous contacterons pour confirmer votre table.</p>
            <button
              onClick={() => setSuccess(false)}
              className="mt-4 text-sm text-gray-400 hover:text-white underline"
            >
              Faire une nouvelle réservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Nombre de personnes</label>
                <input
                  type="number"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  min="1"
                  max="20"
                  required
                  className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Date et heure</label>
              <input
                type="datetime-local"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm uppercase tracking-wide block mb-2">Message (optionnel)</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-400 text-black py-4 font-semibold uppercase tracking-wide hover:bg-amber-300 transition-colors disabled:opacity-50"
            >
              {loading ? 'Envoi en cours...' : 'Confirmer la réservation'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}