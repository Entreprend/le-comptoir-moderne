import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin');
  };

  return (
    <main className="bg-gray-950 min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-white text-3xl font-bold">
              Le Comptoir <span className="text-amber-400">Moderne</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">Tableau de bord</p>
          </div>
          <button
            onClick={handleLogout}
            className="border border-gray-600 text-gray-400 px-4 py-2 text-sm uppercase tracking-wide hover:border-red-400 hover:text-red-400 transition-colors"
          >
            Déconnexion
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/admin/dishes"
            className="bg-gray-900 border border-gray-800 p-8 hover:border-amber-400 transition-colors group"
          >
            <span className="text-4xl mb-4 block">🍽️</span>
            <h2 className="text-white text-xl font-semibold mb-2 group-hover:text-amber-400 transition-colors">
              Gérer les plats
            </h2>
            <p className="text-gray-400 text-sm">
              Ajouter, modifier ou supprimer les plats et catégories du menu.
            </p>
          </Link>

          <Link
            to="/admin/reservations"
            className="bg-gray-900 border border-gray-800 p-8 hover:border-amber-400 transition-colors group"
          >
            <span className="text-4xl mb-4 block">📅</span>
            <h2 className="text-white text-xl font-semibold mb-2 group-hover:text-amber-400 transition-colors">
              Gérer les réservations
            </h2>
            <p className="text-gray-400 text-sm">
              Consulter et mettre à jour le statut des réservations clients.
            </p>
          </Link>
        </div>

      </div>
    </main>
  );
}