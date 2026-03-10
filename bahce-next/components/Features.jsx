const featureList = [
  { emoji: '🌿', title: 'Taze Malzemeler', desc: 'Her gün özenle seçilmiş taze malzemelerle hazırlanan yemekler.' },
  { emoji: '🥗', title: 'Sağlıklı & Hafif', desc: 'Dengeli ve besleyici seçenekler her yaş için uygun.' },
  { emoji: '🌾', title: 'Zengin Menü', desc: 'Kahvaltıdan tatlıya geniş ve çeşitli menü seçenekleri.' },
  { emoji: '🌸', title: 'Özenli Servis', desc: 'Her detaya özen göstererek sunulan kaliteli hizmet anlayışı.' },
  { emoji: '🏡', title: 'Bahçe Kültürü', desc: 'Açık havada doğayla iç içe huzurlu ve ferah bir deneyim.' },
];

export default function Features() {
  return (
    <section id="hakkimizda" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-1.5 bg-moss-pl text-moss text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            Neden Bahçe Tadı?
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Bahçe Tadı&apos;nın temel<br />özellikleri
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md">
            Akyazı&apos;da lezzetli yemekler, kaliteli kahve ve huzurlu bir ortamla misafirlerimize
            unutulmaz anlar yaşatıyoruz.
          </p>

          <div className="flex flex-col gap-4 mb-8">
            {featureList.map((f, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-moss-pl rounded-xl flex items-center justify-center text-lg flex-shrink-0
                  group-hover:bg-moss group-hover:text-white transition-all duration-200">
                  {f.emoji}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{f.title}</h4>
                  <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="#iletisim"
            className="inline-flex items-center gap-2 bg-moss text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
            Daha Fazla Oku
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Right — two images */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden h-96 group">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80"
              alt="Yemekler" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden h-96 mt-8 group">
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80"
              alt="Ortam" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
