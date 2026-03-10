export default function Reservation() {
  return (
    <section id="rezervasyon" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
      <div className="relative bg-moss rounded-3xl overflow-hidden p-8 lg:p-12">
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute right-16 -bottom-20 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute left-1/2 top-0 w-32 h-32 rounded-full bg-yellow-400/10 pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white mb-3">
              Masa Rezervasyonu Yapmak İster misiniz?
            </h2>
            <p className="text-white/70 text-sm leading-relaxed">
              Telefonla ya da WhatsApp üzerinden rezervasyon yapabilir, mekanımıza önceden yer ayırtabilirsiniz.
              Sevdiklerinizle özel anlar için bizi arayın.
            </p>
          </div>
          <a href="tel:+905001234567"
            className="flex-shrink-0 bg-white text-moss font-extrabold px-8 py-4 rounded-full text-sm whitespace-nowrap
              hover:bg-gray-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
            Masa Ayırt →
          </a>
        </div>
      </div>
    </section>
  );
}
