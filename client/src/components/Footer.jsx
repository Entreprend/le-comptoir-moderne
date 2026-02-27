import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo & description */}
        <div>
          <h3 className="text-white font-bold text-lg tracking-widest uppercase mb-3">
            Le Comptoir <span className="text-amber-400">Moderne</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Une cuisine raffinée dans une ambiance chaleureuse. Ouvert du mardi au dimanche.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white text-sm uppercase tracking-widest mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Accueil', path: '/' },
              { label: 'Menu', path: '/menu' },
              { label: 'À propos', path: '/about' },
              { label: 'Réservation', path: '/reservation' },
              { label: 'Contact', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-amber-400 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Infos */}
        <div>
          <h4 className="text-white text-sm uppercase tracking-widest mb-4">Infos</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 12 Rue de la Paix, Paris</li>
            <li>📞 +33 1 23 45 67 89</li>
            <li>✉️ contact@lecomptoirmoderne.com</li>
            <li className="pt-2">Mardi — Dimanche</li>
            <li>12h00 — 14h30 | 19h00 — 22h30</li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-gray-800 text-center text-xs">
        © 2026 Le Comptoir Moderne. Tous droits réservés.
      </div>
    </footer>
  );
}