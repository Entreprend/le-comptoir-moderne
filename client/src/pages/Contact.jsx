export default function Contact() {
  return (
    <main className="bg-gray-950 min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-2">Contact</p>
          <h1 className="text-white text-4xl md:text-5xl font-bold">Nous trouver</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Infos */}
          <div className="space-y-8">
            {[
              { icon: '📍', label: 'Adresse', value: '12 Rue de la Paix, 75001 Paris' },
              { icon: '📞', label: 'Téléphone', value: '+33 1 23 45 67 89' },
              { icon: '✉️', label: 'Email', value: 'contact@lecomptoirmoderne.com' },
              { icon: '🕐', label: 'Horaires', value: 'Mar — Dim : 12h-14h30 | 19h-22h30' },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-amber-400 text-sm uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Carte Google Maps */}
          <div className="h-80 bg-gray-800 overflow-hidden">
            <iframe
              title="Localisation"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.3309!3d48.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUyJzExLjMiTiAysDIwJzExLjIiRQ!5e0!3m2!1sfr!2sfr!4v1620000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </main>
  );
}