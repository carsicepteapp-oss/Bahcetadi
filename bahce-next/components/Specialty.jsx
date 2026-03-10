export default function Specialty() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-moss rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left */}
          <div className="p-8 lg:p-12">
            <p className="text-moss-lt text-xs font-semibold uppercase tracking-widest mb-3">Bizi Farklı Kılan</p>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-6">
              Bahçe Tadı&apos;nın farkı nedir?
            </h2>
            <div className="flex gap-8">
              {[['4.3', 'Müşteri Puanı'], ['500+', 'Mutlu Misafir'], ['Akyazı', 'Sakarya']].map(([val, label]) => (
                <div key={label}>
                  <p className="text-2xl font-extrabold text-yellow-400">{val}</p>
                  <p className="text-white/60 text-[11px] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="p-8 lg:p-12 bg-white/5">
            <p className="text-white/80 text-sm leading-[1.95] mb-6">
              Bahçe Tadı, Akyazı&apos;da keyifli bir kahvaltı, kaliteli bir kahve molası ve sevdiklerinizle huzurlu vakit
              geçirmek isteyenler için tasarlanmış sıcak bir buluşma noktasıdır. Bahçeli yapısı, ferah atmosferi,
              özenli sunumları ve aile dostu ortamıyla misafirlerine lezzet ve konforu bir arada sunar.
            </p>
            <a href="#hakkimizda"
              className="inline-flex items-center gap-2 bg-white text-moss text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
              Daha Fazla Bilgi
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
