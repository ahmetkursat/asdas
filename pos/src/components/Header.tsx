import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  ChevronDown,
  Search,
  Sun,
  Moon,
  X,
  Home,
  LayoutGrid,
  Calculator,
  BookOpen,
  CheckSquare,
  ArrowRight,
  Sliders,
  Snowflake,
  Flame,
  Wind,
  Tv,
} from 'lucide-react';
import { categories, searchSite } from '../data';
import type { CategoryId, RouteId } from '../types/guide';

interface HeaderProps {
  activeRoute: RouteId;
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigate: (hash: string, featureId?: string) => void;
}

function getCatIcon(id: CategoryId) {
  const cls = 'w-4 h-4 shrink-0';
  switch (id) {
    case 'bulasik-makinesi': return <Sliders className={cls} />;
    case 'buzdolabi': return <Snowflake className={cls} />;
    case 'ankastre-set': return <Flame className={cls} />;
    case 'kurutma-makinesi': return <Wind className={cls} />;
    case 'televizyon': return <Tv className={cls} />;
  }
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  darkMode,
  onToggleTheme,
  onNavigate,
}) => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const megaRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const searchHits = searchSite(searchQuery);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setSearchOpen(false);
        setMobileCatOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const isCategoryRoute = categories.some((c) => c.id === activeRoute);

  return (
    <>
      {/* 1. Duyuru Şeridi (en üstte, tıklanabilir, sabit değil ki mobil sticky bütçesi korunsun) */}
      <div className="bg-slate-900 dark:bg-[#162032] text-slate-100 border-b border-slate-800 no-print">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-center text-center">
          <a
            href="#liste"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#liste');
            }}
            className="text-xs sm:text-[13px] font-medium hover:text-blue-300 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Aralık 2026 çeyiz dönemi: Mağazaya gitmeden önce 18 maddelik kontrol listesini doldur</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      {/* 2. Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#121A26]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 no-print">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Özgün Logo */}
          <a
            href="#ana-sayfa"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#ana-sayfa');
            }}
            className="flex items-center gap-2 text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </span>
            <span>ÇeyizPusula</span>
          </a>

          {/* Zone 2: Desktop Navigation + Mega Menu */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <div ref={megaRef} className="relative">
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                aria-expanded={megaOpen}
                className={`inline-flex items-center gap-1 py-1.5 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCategoryRoute ? 'text-blue-700 dark:text-blue-400 font-semibold' : ''
                }`}
              >
                <span>Kategoriler</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[660px] bg-white dark:bg-[#121A26] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-4 z-50">
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((cat) => (
                      <a
                        key={cat.id}
                        href={`#${cat.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setMegaOpen(false);
                          onNavigate(`#${cat.id}`);
                        }}
                        className={`p-3 rounded-xl border transition-colors flex items-start gap-3 ${
                          activeRoute === cat.id
                            ? 'bg-blue-50/70 dark:bg-blue-950/35 border-blue-300 dark:border-blue-800'
                            : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: cat.accentColor }}
                        >
                          {getCatIcon(cat.id)}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {cat.shortTitle}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {cat.menuDescription}
                          </div>
                          <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-1">
                            {cat.features.length} özellik · {cat.comparisons.length} karşılaştırma
                          </div>
                        </div>
                      </a>
                    ))}

                    <a
                      href="#araclar/sihirbaz"
                      onClick={(e) => {
                        e.preventDefault();
                        setMegaOpen(false);
                        onNavigate('#araclar/sihirbaz');
                      }}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 transition-colors flex flex-col justify-center"
                    >
                      <div className="text-sm font-bold text-blue-700 dark:text-blue-400">
                        Nereden başlayacağını bilmiyor musun?
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Bana Hangisi Uygun sihirbazı ile 1 dakikada özellik listeni çıkar →
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#araclar"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#araclar');
              }}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeRoute === 'araclar' ? 'text-blue-700 dark:text-blue-400 font-semibold' : ''
              }`}
            >
              Araçlar
            </a>
            <a
              href="#sozluk"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#sozluk');
              }}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeRoute === 'sozluk' ? 'text-blue-700 dark:text-blue-400 font-semibold' : ''
              }`}
            >
              Sözlük
            </a>
            <a
              href="#liste"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#liste');
              }}
              className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                activeRoute === 'liste' ? 'text-blue-700 dark:text-blue-400 font-semibold' : ''
              }`}
            >
              Kontrol Listesi
            </a>
          </nav>

          {/* Zone 3: Search & Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Site içi arama"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/70 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Özellik veya terim ara</span>
              <span className="sm:hidden">Ara</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={darkMode ? 'Açık temaya geç' : 'Koyu temaya geç'}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Site içi arama"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-xl bg-white dark:bg-[#121A26] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Örn: No Frost, 65 inç, 56x49, Zeolit, ısı pompası, 120 Hz..."
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Aramayı kapat"
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
              {searchQuery.trim().length < 2 ? (
                <div className="p-5 space-y-3">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Popüler hızlı aramalar
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['No Frost', '55 vs 65', 'İndüksiyon', 'Isı pompası', 'Zeolit', 'HDMI 2.1', 'SN-T'].map(
                      (term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/50 cursor-pointer"
                        >
                          {term}
                        </button>
                      )
                    )}
                  </div>
                </div>
              ) : searchHits.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  "{searchQuery}" için sonuç bulunamadı.
                </div>
              ) : (
                searchHits.map((hit, idx) => (
                  <button
                    key={`${hit.hash}-${hit.title}-${idx}`}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      onNavigate(hit.hash, hit.featureId);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {hit.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {hit.subtitle}
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-blue-700 dark:text-blue-400 shrink-0">
                      {hit.type === 'kategori'
                        ? 'Kategori'
                        : hit.type === 'ozellik'
                          ? 'Özellik'
                          : hit.type === 'karsilastirma'
                            ? 'Tablo'
                            : hit.type === 'sozluk'
                              ? 'Sözlük'
                              : 'Araç'}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Category Bottom Drawer */}
      {mobileCatOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 flex items-end md:hidden no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Kategoriler menüsü"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileCatOpen(false);
          }}
        >
          <div className="w-full bg-white dark:bg-[#121A26] rounded-t-2xl border-t border-slate-200 dark:border-slate-800 p-4 pb-6 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Kategori Rehberleri
              </span>
              <button
                type="button"
                onClick={() => setMobileCatOpen(false)}
                aria-label="Kapat"
                className="p-1.5 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileCatOpen(false);
                    onNavigate(`#${cat.id}`);
                  }}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    activeRoute === cat.id
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-400 dark:border-blue-700'
                      : 'bg-slate-50/70 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: cat.accentColor }}
                    >
                      {getCatIcon(cat.id)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {cat.shortTitle}
                      </div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {cat.features.length} özellik · {cat.comparisons.length} karşılaştırma
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Mobil Alt Sekme Çubuğu (Sabit, kompakt 56px) */}
      <nav
        aria-label="Mobil alt menü"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 dark:bg-[#121A26]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 no-print"
      >
        <button
          type="button"
          onClick={() => onNavigate('#ana-sayfa')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
            activeRoute === 'ana-sayfa'
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Ana Sayfa</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileCatOpen(true)}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
            isCategoryRoute
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Kategoriler</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#araclar')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
            activeRoute === 'araclar'
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Araçlar</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#sozluk')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
            activeRoute === 'sozluk'
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Sözlük</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#liste')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
            activeRoute === 'liste'
              ? 'text-blue-700 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <CheckSquare className="w-4 h-4" />
          <span>Liste</span>
        </button>
      </nav>
    </>
  );
};
