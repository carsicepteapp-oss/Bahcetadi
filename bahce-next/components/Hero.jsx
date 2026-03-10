const dishItems = [
  { emoji: '🌅', title: 'Serpme Kahvaltı', desc: 'Peynir, zeytin, bal, kaymak ve daha fazlası' },
  { emoji: '☕', title: 'Kahve Çeşitleri', desc: 'Filtre, latte, cappuccino ve özel karışımlar' },
  { emoji: '🍰', title: 'San Sebastian', desc: 'İmza cheesecake ve waffle tatlıları' },
  { emoji: '🍽️', title: 'Ana Yemekler', desc: 'Mantı, makarna, köfte, burger ve wrap' },
  { emoji: '🥤', title: 'İçecekler', desc: 'Taze sıkma, limonatalar ve bitki çayları' },
];

const photos = [
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80', alt: 'Kahvaltı', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=350&q=80', alt: 'Kahve', span: '' },
  { src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=350&q=80', alt: 'Cheesecake', span: '' },
];

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

        {/* Left */}
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 bg-moss-pl text-moss text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <span className="text-yellow-400">★★★★</span> 4.3 / 5 — Akyazı&apos;nın Sevilen Mekanı
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-4">
            Bahçede <span className="text-moss">Huzur</span>,<br />Masada Lezzet
          </h1>

          <p className="text-gray-500 text-base leading-relaxed max-w-xl mb-8">
            Akyazı&apos;da kahvaltıdan tatlıya, kahveden akşam buluşmalarına uzanan lezzet dolu bir deneyim.
            Bahçeli, huzurlu ve özenli bir mekan.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a href="#menu"
              className="bg-moss text-white font-semibold px-7 py-3 rounded-full text-sm hover:bg-green-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
              Menüyü Gör
            </a>
            <a href="#rezervasyon"
              className="border-2 border-moss text-moss font-semibold px-7 py-3 rounded-full text-sm hover:bg-moss hover:text-white transition-all">
              Rezervasyon Yap
            </a>
          </div>

          {/* Photo collage */}
          <div className="grid grid-cols-3 grid-rows-2 gap-3 h-72">
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80"
                alt="Kahvaltı" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="rounded-2xl overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=350&q=80"
                alt="Kahve" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="rounded-2xl overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=350&q=80"
                alt="Cheesecake" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>

        {/* Right — dish list */}
        <div className="lg:w-72 xl:w-80 flex-shrink-0">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Menümüzden</p>
          <div className="flex flex-col gap-3">
            {dishItems.map((item, i) => (
              <div key={i}
                className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
                <div className="w-11 h-11 bg-moss-pl rounded-xl flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-moss group-hover:text-white transition-colors duration-200">
                  {item.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">{item.title}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 flex-shrink-0 group-hover:text-moss transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-2 mt-5">
            {[['4.3', 'Puan'], ['500+', 'Misafir'], ['Akyazı', 'Sakarya']].map(([val, label]) => (
              <div key={label} className="text-center py-3 bg-moss-pl rounded-2xl">
                <p className="font-extrabold text-moss text-lg leading-none">{val}</p>
                <p className="text-gray-500 text-[10px] mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
