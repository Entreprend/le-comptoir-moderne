import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-white font-bold text-xl tracking-widest uppercase">
          Le Comptoir <span className="text-amber-400">Moderne</span>
        </Link>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Accueil', path: '/' },
            { label: 'Menu', path: '/menu' },
            { label: 'À propos', path: '/about' },
            { label: 'Contact', path: '/contact' },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-gray-300 hover:text-amber-400 transition-colors text-sm tracking-wide uppercase"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            className="bg-amber-400 text-black px-5 py-2 text-sm font-semibold uppercase tracking-wide hover:bg-amber-300 transition-colors"
          >
            Réserver
          </Link>
        </div>

        {/* Burger menu mobile */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-black px-6 pb-6 flex flex-col gap-4">
          {[
            { label: 'Accueil', path: '/' },
            { label: 'Menu', path: '/menu' },
            { label: 'À propos', path: '/about' },
            { label: 'Contact', path: '/contact' },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-amber-400 transition-colors text-sm tracking-wide uppercase"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            onClick={() => setIsOpen(false)}
            className="bg-amber-400 text-black px-5 py-2 text-sm font-semibold uppercase tracking-wide text-center"
          >
            Réserver
          </Link>
        </div>
      )}
    </nav>
  );
}