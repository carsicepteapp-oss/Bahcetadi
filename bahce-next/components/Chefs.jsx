'use client';

const team = [
  { name: 'Ayşe Hanım', role: 'Baş Aşçı', exp: '12 yıl deneyim', initials: 'AH', color: '#3A7D44', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf9?auto=format&fit=crop&w=200&q=80' },
  { name: 'Mehmet Bey', role: 'Pastane Şefi', exp: '9 yıl deneyim', initials: 'MB', color: '#1565C0', img: 'https://images.unsplash.com/photo-1583394293214-1f10b9e6e4e1?auto=format&fit=crop&w=200&q=80' },
  { name: 'Zeynep Hanım', role: 'Kahve Uzmanı', exp: '6 yıl deneyim', initials: 'ZH', color: '#D32F2F', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=200&q=80' },
];

export default function Chefs() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900">Ekibimizle Tanışın</h2>
        <a href="#iletisim" className="hidden sm:flex items-center gap-1.5 text-moss text-sm font-semibold hover:underline">
          Tümünü Gör
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {team.map((m, i) => (
          <div key={i}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-7 text-center hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4"
              style={{ outline: `4px solid ${m.color}20` }}>
              <img src={m.img} alt={m.name} className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.style.background = m.color + '20';
                  e.currentTarget.parentElement.innerHTML =
                    `<span style="color:${m.color};font-size:1.5rem;font-weight:800;display:flex;align-items:center;justify-content:center;height:100%">${m.initials}</span>`;
                }} />
            </div>
            <h3 className="font-bold text-gray-900 text-base">{m.name}</h3>
            <p className="text-sm font-medium mt-0.5" style={{ color: m.color }}>{m.role}</p>
            <p className="text-gray-400 text-xs mt-1">{m.exp}</p>
            <div className="flex justify-center gap-2 mt-4">
              {['📸', '💬', '📘'].map((icon, j) => (
                <button key={j}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm hover:bg-moss hover:text-white transition-colors">
                  {icon}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
