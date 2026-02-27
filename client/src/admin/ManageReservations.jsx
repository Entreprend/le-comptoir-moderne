import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getReservations, updateReservation } from '../api';

export default function ManageReservations() {
  const [reservations, setReservations] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await getReservations();
      setReservations(res.data);
    } catch {
      console.error('Erreur');
    }
  };

  const handleStatus = async (id, status) => {
    await updateReservation(id, { status });
    fetchReservations();
  };

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter);

  const statusColor = {
    pending: 'text-yellow-400',
    confirmed: 'text-green-400',
    cancelled: 'text-red-400',
  };

  const statusLabel = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    cancelled: 'Annulée',
  };

  return (
    <main className="bg-gray-950 min-h-screen px-6 py-12">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-white text-2xl font-bold">📅 Gestion des réservations</h1>
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-amber-400 text-sm uppercase tracking-wide">
            ← Retour
          </Link>
        </div>

        {/* Filtres */}
        <div className="flex gap-3 mb-8">
          {['all', 'pending', 'confirmed', 'cancelled'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm uppercase tracking-wide transition-colors ${
                filter === f ? 'bg-amber-400 text-black' : 'border border-gray-600 text-gray-400 hover:border-amber-400 hover:text-amber-400'
              }`}
            >
              {f === 'all' ? 'Toutes' : statusLabel[f]}
            </button>
          ))}
        </div>

        {/* Liste */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <p className="text-gray-400 text-center py-12">Aucune réservation.</p>
          ) : (
            filtered.map(r => (
              <div key={r._id} className="bg-gray-900 border border-gray-800 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-white font-semibold text-lg">{r.name}</p>
                    <p className="text-gray-400 text-sm">{r.email} · {r.phone}</p>
                  </div>
                  <span className={`text-sm uppercase tracking-wide font-semibold ${statusColor[r.status]}`}>
                    {statusLabel[r.status]}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-500 uppercase tracking-wide text-xs mb-1">Date</p>
                    <p className="text-white">{new Date(r.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 uppercase tracking-wide text-xs mb-1">Personnes</p>
                    <p className="text-white">{r.guests} personne{r.guests > 1 ? 's' : ''}</p>
                  </div>
                  {r.message && (
                    <div>
                      <p className="text-gray-500 uppercase tracking-wide text-xs mb-1">Message</p>
                      <p className="text-white">{r.message}</p>
                    </div>
                  )}
                </div>
                {r.status === 'pending' && (
                  <div className="flex gap-3">
                    <button onClick={() => handleStatus(r._id, 'confirmed')}
                      className="bg-green-600 text-white px-4 py-2 text-sm uppercase tracking-wide hover:bg-green-500 transition-colors">
                      Confirmer
                    </button>
                    <button onClick={() => handleStatus(r._id, 'cancelled')}
                      className="border border-red-600 text-red-400 px-4 py-2 text-sm uppercase tracking-wide hover:bg-red-600 hover:text-white transition-colors">
                      Annuler
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

      </div>
    </main>
  );
}