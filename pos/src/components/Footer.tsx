import React, { useEffect, useState } from 'react';
import { ArrowUp, Compass } from 'lucide-react';
import { categories } from '../data';

export const Footer: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121A26] pb-20 md:pb-10 no-print">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Brand & Independence Statement */}
            <div className="md:col-span-5 space-y-3">
              <a
                href="#ana-sayfa"
                className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-slate-900 dark:text-slate-50"
              >
                <span className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center">
                  <Compass className="w-3.5 h-3.5" />
                </span>
                <span>ÇeyizPusula</span>
              </a>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Bu site bağımsız bir rehberdir; herhangi bir marka veya mağazayla bağı yoktur. Fiyat ve özellikler modele göre değişir; satın almadan önce güncel ürün sayfasını ve garanti koşullarını kontrol edin. Bilgiler Aralık 2026 itibarıyladır.
              </p>
            </div>

            {/* Link Group 1: Kategoriler */}
            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">Kategoriler</div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href={`#${cat.id}`}
                      className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      {cat.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Link Group 2: Araçlar */}
            <div className="md:col-span-2 space-y-2.5">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">Araçlar</div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#araclar/sihirbaz" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Bana Hangisi Uygun?
                  </a>
                </li>
                <li>
                  <a href="#araclar/tv-mesafe" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    TV Mesafe Hesaplayıcı
                  </a>
                </li>
                <li>
                  <a href="#araclar/isi-pompasi" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Isı Pompası Amortisman
                  </a>
                </li>
                <li>
                  <a href="#araclar/ankastre-olcu" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Ankastre Ölçü Kontrolü
                  </a>
                </li>
                <li>
                  <a href="#araclar/butce" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Bütçe Planlayıcı
                  </a>
                </li>
              </ul>
            </div>

            {/* Link Group 3: Hakkında */}
            <div className="md:col-span-2 space-y-2.5">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100">Hakkında</div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#ana-sayfa" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Ana Bilgi Paneli
                  </a>
                </li>
                <li>
                  <a href="#sozluk" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    A–Z Terimler Sözlüğü
                  </a>
                </li>
                <li>
                  <a href="#liste" className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    Çeyiz Kontrol Listesi
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span>Veri ve mevzuat doğrulaması: Aralık 2026 · AB/TR A–G enerji etiketi & EPDK 2026 tarifesi</span>
            <span>Tarayıcı içi hesaplama · Kişisel veri toplanmaz</span>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Sayfanın başına dön"
          className="fixed bottom-18 md:bottom-6 right-4 sm:right-6 z-30 w-10 h-10 rounded-xl bg-slate-900 dark:bg-blue-600 text-white shadow-lg hover:bg-slate-800 dark:hover:bg-blue-500 flex items-center justify-center transition-colors cursor-pointer no-print"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
};
