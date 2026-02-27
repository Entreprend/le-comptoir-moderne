import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen bg-black flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600')" }}
        />
        <div className="relative z-10 px-6">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-4">Bienvenue</p>
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Le Comptoir<br /><span className="text-amber-400">Moderne</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Une expérience culinaire unique au cœur de Paris
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/reservation"
              className="bg-amber-400 text-black px-8 py-3 font-semibold uppercase tracking-wide hover:bg-amber-300 transition-colors"
            >
              Réserver une table
            </Link>
            <Link
              to="/menu"
              className="border border-white text-white px-8 py-3 font-semibold uppercase tracking-wide hover:bg-white hover:text-black transition-colors"
            >
              Voir le menu
            </Link>
          </div>
        </div>
      </section>

      {/* Section À propos */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-amber-400 uppercase tracking-widest text-sm mb-3">Notre histoire</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Une cuisine du marché, revisitée</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Fondé en 2018, Le Comptoir Moderne est né de la passion de notre chef pour les produits frais et locaux. Chaque plat est une invitation à voyager.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Notre carte change au fil des saisons pour vous offrir le meilleur de chaque terroir.
            </p>
            <Link
              to="/about"
              className="text-amber-500 font-semibold uppercase tracking-wide hover:text-amber-400 transition-colors"
            >
              En savoir plus →
            </Link>
          </div>
          <div className="h-96 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800')" }}
          />
        </div>
      </section>

      {/* Section chiffres */}
      <section className="bg-gray-950 py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: '6+', label: 'Années d\'expérience' },
            { number: '120', label: 'Couverts' },
            { number: '3', label: 'Étoiles Michelin' },
            { number: '98%', label: 'Clients satisfaits' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-amber-400 text-4xl font-bold mb-2">{stat.number}</p>
              <p className="text-gray-400 text-sm uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-amber-400 py-20 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Prêt à vivre l'expérience ?
        </h2>
        <p className="text-black/70 mb-8 text-lg">Réservez votre table dès maintenant</p>
        <Link
          to="/reservation"
          className="bg-black text-white px-10 py-4 font-semibold uppercase tracking-wide hover:bg-gray-900 transition-colors"
        >
          Réserver
        </Link>
      </section>
    </main>
  );
}