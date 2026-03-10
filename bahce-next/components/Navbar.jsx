'use client';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Logo */}
          <a href="#" className="flex-shrink-0 select-none">
            <span className="text-2xl font-extrabold tracking-tight leading-none">
              <span style={{color:'#F4C430'}}>b</span>
              <span style={{color:'#3A7D44'}}>a</span>
              <span style={{color:'#D32F2F'}}>h</span>
              <span style={{color:'#1565C0'}}>ç</span>
              <span style={{color:'#F4C430'}}>e</span>
              <span className="text-gray-300 mx-1">·</span>
              <span style={{color:'#D32F2F'}}>t</span>
              <span style={{color:'#3A7D44'}}>a</span>
              <span style={{color:'#1565C0'}}>d</span>
              <span style={{color:'#E65100'}}>ı</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7">
            {[['#', 'Ana Sayfa'], ['#menu', 'Menü'], ['#hakkimizda', 'Hakkımızda'], ['#iletisim', 'İletişim']].map(([href, label]) => (
              <a key={label} href={href}
                className="text-sm font-medium text-gray-600 hover:text-moss transition-colors duration-150 relative group">
                {label}
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-moss scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200 rounded-full" />
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-moss/30 transition-all">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input type="text" placeholder="Ara…"
                className="bg-transparent text-xs outline-none w-24 text-gray-600 placeholder-gray-400" />
            </div>

            {/* Cart */}
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>

            {/* CTA */}
            <a href="#rezervasyon"
              className="bg-moss text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-px">
              Rezervasyon
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Menu">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-100 py-4 flex flex-col gap-3">
            {[['#', 'Ana Sayfa'], ['#menu', 'Menü'], ['#hakkimizda', 'Hakkımızda'], ['#iletisim', 'İletişim']].map(([href, label]) => (
              <a key={label} href={href} onClick={() => setOpen(false)}
                className="text-sm font-medium text-gray-700 py-1.5">{label}</a>
            ))}
            <a href="#rezervasyon" onClick={() => setOpen(false)}
              className="mt-2 bg-moss text-white text-sm font-semibold py-2.5 rounded-full text-center">
              Rezervasyon Yap
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
