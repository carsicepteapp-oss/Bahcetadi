export default function Footer() {
  return (
    <footer className="bg-gray-950 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-800">

          {/* Col 1 */}
          <div>
            <div className="text-2xl font-extrabold mb-3 select-none">
              <span style={{color:'#F4C430'}}>b</span>
              <span style={{color:'#3A7D44'}}>a</span>
              <span style={{color:'#D32F2F'}}>h</span>
              <span style={{color:'#1565C0'}}>ç</span>
              <span style={{color:'#F4C430'}}>e</span>
              <span className="text-gray-700 mx-1">·</span>
              <span style={{color:'#D32F2F'}}>t</span>
              <span style={{color:'#3A7D44'}}>a</span>
              <span style={{color:'#1565C0'}}>d</span>
              <span style={{color:'#E65100'}}>ı</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed mb-5 max-w-[220px]">
              Bahçede huzur, masada lezzet. Akyazı&apos;nın sıcak kafe-restoranı.
            </p>
            <div className="flex gap-2">
              {['📸','💬','📘'].map((icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center text-sm hover:bg-moss transition-colors duration-200">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Hizmetlerimiz</h4>
            <ul className="flex flex-col gap-2.5">
              {['Kahvaltı', 'Kahve & İçecek', 'Tatlılar', 'Ana Yemekler', 'Rezervasyon'].map(s => (
                <li key={s}><a href="#" className="text-gray-500 text-sm hover:text-moss transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Kurumsal</h4>
            <ul className="flex flex-col gap-2.5">
              {['Hakkımızda', 'Ekibimiz', 'Kariyer', 'Basın'].map(s => (
                <li key={s}><a href="#" className="text-gray-500 text-sm hover:text-moss transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div id="iletisim">
            <h4 className="text-white font-semibold text-sm mb-4">İletişim</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-base">📍</span>
                <span className="text-gray-500 text-sm">Yunus Emre Mah., Ada Cad.,<br />Akyazı / Sakarya</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+905001234567" className="text-gray-500 text-sm hover:text-moss">0 500 123 45 67</a>
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:merhaba@bahcetadi.com" className="text-gray-500 text-sm hover:text-moss">merhaba@bahcetadi.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-700 text-xs">© 2025 Bahçe Tadı Cafe & Bistro. Tüm hakları saklıdır.</p>
          <p className="text-gray-700 text-xs">Yunus Emre Mah., Ada Cad., Akyazı / Sakarya</p>
        </div>
      </div>
    </footer>
  );
}
