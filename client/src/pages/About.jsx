export default function About() {
  return (
    <main className="bg-gray-950 min-h-screen pt-24 pb-16">

      {/* Hero */}
      <section className="relative h-72 bg-black flex items-center justify-center text-center mb-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600')" }}
        />
        <div className="relative z-10 px-6">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Notre histoire</p>
          <h1 className="text-white text-4xl md:text-5xl font-bold">À propos de nous</h1>
        </div>
      </section>

      {/* Histoire */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <div
          className="h-96 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800')" }}
        />
        <div>
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-3">Depuis 2018</p>
          <h2 className="text-white text-3xl font-bold mb-6">Une passion pour la cuisine de saison</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Le Comptoir Moderne est né d'une vision simple : proposer une cuisine honnête, généreuse et ancrée dans les produits du terroir français.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Notre chef, formé dans les plus grandes maisons parisiennes, revisite chaque saison les classiques de la gastronomie avec une touche résolument moderne.
          </p>
        </div>
      </section>

      {/* Équipe */}
      <section className="bg-gray-900 py-20 px-6 mb-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Les artisans</p>
            <h2 className="text-white text-3xl font-bold">Notre équipe</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Thomas Dupont', role: 'Chef Executive', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400' },
              { name: 'Sophie Martin', role: 'Cheffe Pâtissière', img: 'https://images.unsplash.com/photo-1583394293214-0e813b2b7e5e?w=400' },
              { name: 'Marc Leroy', role: 'Sommelier', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400' },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div
                  className="w-40 h-40 rounded-full bg-cover bg-center mx-auto mb-4"
                  style={{ backgroundImage: `url('${member.img}')` }}
                />
                <h3 className="text-white font-semibold text-lg">{member.name}</h3>
                <p className="text-amber-400 text-sm uppercase tracking-wide">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Ce qui nous guide</p>
          <h2 className="text-white text-3xl font-bold">Nos valeurs</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '🌿', title: 'Produits locaux', desc: 'Nous travaillons exclusivement avec des producteurs locaux et de saison.' },
            { icon: '👨‍🍳', title: 'Savoir-faire', desc: 'Chaque plat est préparé avec soin et passion par notre brigade.' },
            { icon: '🍷', title: 'Convivialité', desc: 'Nous croyons que le repas est avant tout un moment de partage.' },
          ].map((val) => (
            <div key={val.title} className="text-center p-6 border border-gray-800">
              <span className="text-4xl mb-4 block">{val.icon}</span>
              <h3 className="text-white font-semibold text-lg mb-3">{val.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}