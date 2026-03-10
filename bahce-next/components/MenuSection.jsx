'use client';
import { useState } from 'react';

const cats = [
  { id: 'all', label: 'Tümü' },
  { id: 'kahvalti', label: '☀️ Kahvaltı' },
  { id: 'kahve', label: '☕ Kahve' },
  { id: 'tatli', label: '🍰 Tatlılar' },
  { id: 'ana', label: '🍽️ Ana Yemekler' },
  { id: 'icecek', label: '🥤 İçecekler' },
];

const items = [
  { id:1,  title:'Serpme Kahvaltı',         desc:'Peynir, zeytin, bal, kaymak, reçel ve taze sebzelerle hazırlanan zengin tabak.',        price:'₺180', cat:'kahvalti', badge:'İmza Ürün', emoji:'🍳', bg:'linear-gradient(135deg,#fef3c7,#fde68a)',  img:'/images/menu/kahvalti-serpme.jpg' },
  { id:2,  title:'Sabahın Yumurtası',       desc:'Menemen, sahanda veya haşlama; taze ekmek eşliğinde klasik kahvaltı keyfi.',            price:'₺90',  cat:'kahvalti', badge:null,        emoji:'🥚', bg:'linear-gradient(135deg,#fffbeb,#fef08a)',  img:'/images/menu/kahvalti-yumurta.jpg' },
  { id:3,  title:'Filtre Kahve',            desc:'Özenle seçilmiş çekirdeklerden, ustaca demlenen filtre kahve deneyimi.',                price:'₺55',  cat:'kahve',    badge:null,        emoji:'☕', bg:'linear-gradient(135deg,#d6b896,#92593b)',  img:'/images/menu/kahve-filtre.jpg' },
  { id:4,  title:'Latte & Cappuccino',      desc:'İtalyan usulü espresso bazlı kahveler; soğuk veya sıcak seçeneklerle.',                price:'₺70',  cat:'kahve',    badge:null,        emoji:'🥛', bg:'linear-gradient(135deg,#e5d3c0,#c9a882)',  img:'/images/menu/kahve-latte.jpg' },
  { id:5,  title:'San Sebastian Cheesecake',desc:'Kremalı ve hafif yanmış üstüyle müşterilerin favorisi imzalı cheesecake.',              price:'₺95',  cat:'tatli',    badge:'Sevilen',   emoji:'🎂', bg:'linear-gradient(135deg,#fef9ee,#fde68a)',  img:'/images/menu/tatli-cheesecake.jpg' },
  { id:6,  title:'Waffle',                  desc:"Meyveli, çikolatalı ya da Nutella'lı waffle seçenekleriyle keyifli tatlı molası.",     price:'₺75',  cat:'tatli',    badge:null,        emoji:'🧇', bg:'linear-gradient(135deg,#fde68a,#f59e0b)',  img:'/images/menu/tatli-waffle.jpg' },
  { id:7,  title:'El Açması Mantı',         desc:'Yoğurtlu ve domates soslu, ince açılmış hamurla hazırlanan geleneksel mantı.',         price:'₺110', cat:'ana',      badge:'Ana Öğün',  emoji:'🥟', bg:'linear-gradient(135deg,#fce7f3,#fbcfe8)',  img:'/images/menu/ana-manti.jpg' },
  { id:8,  title:'Burger & Wrap',           desc:'Ev yapımı dokunuşlarla hazırlanan doyurucu burger ve wrap seçenekleri.',               price:'₺130', cat:'ana',      badge:null,        emoji:'🍔', bg:'linear-gradient(135deg,#fee2e2,#fca5a5)',  img:'/images/menu/ana-burger.jpg' },
  { id:9,  title:'Makarna Çeşitleri',       desc:'Pesto, arabiata veya kremalı sos seçeneğiyle taze makarna; İtalyan lezzetleri.',       price:'₺120', cat:'ana',      badge:null,        emoji:'🍝', bg:'linear-gradient(135deg,#ffedd5,#fdba74)',  img:'/images/menu/ana-makarna.jpg' },
  { id:10, title:'Köfte',                   desc:'Izgara köfte; yanında taze salata ve közlenmiş sebzelerle servis edilir.',              price:'₺115', cat:'ana',      badge:'Ana Öğün',  emoji:'🥩', bg:'linear-gradient(135deg,#fef2f2,#fca5a5)',  img:'/images/menu/ana-kofte.jpg' },
  { id:11, title:'Taze Sıkma & Limonatalar',desc:'Mevsim meyvelerinden sıkılan portakal, greyfurt ve ev yapımı limonata seçenekleri.',  price:'₺55',  cat:'icecek',   badge:null,        emoji:'🍋', bg:'linear-gradient(135deg,#ecfccb,#bef264)',  img:'/images/menu/icecek-limonata.jpg' },
  { id:12, title:'Çay & Bitki Çayları',     desc:'Dem çay, ada çayı, ıhlamur, nane-limon ve meyveli karışımlarla içten bir yudum.',     price:'₺35',  cat:'icecek',   badge:null,        emoji:'🫖', bg:'linear-gradient(135deg,#f0fdf4,#6ee7b7)',  img:'/images/menu/icecek-cay.jpg' },
];

export default function MenuSection() {
  const [active, setActive] = useState('all');
  const [added, setAdded] = useState({});

  const filtered = active === 'all' ? items : items.filter(i => i.cat === active);

  const handleAdd = (id) => {
    setAdded(p => ({ ...p, [id]: true }));
    setTimeout(() => setAdded(p => ({ ...p, [id]: false })), 1500);
  };

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900">Günün Menüsü</h2>
        <div className="flex flex-wrap gap-2">
          {cats.map(c => (
            <button key={c.id} onClick={() => setActive(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                active === c.id ? 'bg-moss text-white shadow-sm scale-105' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map(item => (
          <div key={item.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group">
            <div className="relative h-44 overflow-hidden" style={{ background: item.bg }}>
              {/* Emoji fallback — always visible */}
              <span className="absolute inset-0 flex items-center justify-center text-6xl select-none pointer-events-none">
                {item.emoji}
              </span>
              {/* Real photo on top — hides emoji when loaded */}
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={e => { e.currentTarget.style.display = 'none'; }}
              />
              {item.badge && (
                <span className="absolute top-3 left-3 bg-moss text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-10">
                  {item.badge}
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
              <p className="text-gray-400 text-[12px] leading-relaxed mb-3 line-clamp-2">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-moss text-base">{item.price}</span>
                <button onClick={() => handleAdd(item.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                    added[item.id] ? 'bg-moss text-white scale-90' : 'bg-moss-pl text-moss hover:bg-moss hover:text-white'
                  }`}>
                  {added[item.id] ? '✓' : '+'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
