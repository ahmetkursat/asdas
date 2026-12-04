import React, { useMemo, useState } from 'react';
import { Search, BookOpen, ArrowUpRight } from 'lucide-react';
import { glossaryTerms } from '../data/glossary';
import type { CategoryId } from '../types/guide';

const FILTER_OPTIONS: Array<{ id: CategoryId | 'tumu' | 'genel'; label: string }> = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'genel', label: 'Genel / Enerji' },
  { id: 'bulasik-makinesi', label: 'Bulaşık' },
  { id: 'buzdolabi', label: 'Buzdolabı' },
  { id: 'ankastre-set', label: 'Ankastre' },
  { id: 'kurutma-makinesi', label: 'Kurutma' },
  { id: 'televizyon', label: 'Televizyon' },
];

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<CategoryId | 'tumu' | 'genel'>('tumu');

  const sortedTerms = useMemo(
    () => [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term, 'tr-TR')),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return sortedTerms.filter((item) => {
      const catMatch = catFilter === 'tumu' || item.category === catFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.term.toLocaleLowerCase('tr-TR').includes(q) ||
        item.shortDef.toLocaleLowerCase('tr-TR').includes(q) ||
        item.analogy.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [sortedTerms, query, catFilter]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Çeyiz Rehberi · A–Z Sözlük · Aralık 2026
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Beyaz Eşya ve TV Terimleri Sözlüğü (A–Z)
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Mağaza etiketlerinde veya ürün kataloglarında karşınıza çıkan teknik kısaltmaların tamamını günlük hayattan sade benzetmelerle anında arayın. Toplam{' '}
          <span className="font-mono font-semibold tabular-nums">{glossaryTerms.length}</span> terim içerir.
        </p>
      </header>

      {/* Search and filter toolbar */}
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Terim ara: örn. No Frost, Zeolit, Local Dimming, SN-T, SKTT, eARC..."
            aria-label="Sözlükte terim ara"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setCatFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  catFilter === opt.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {filtered.length} sonuç gösteriliyor
          </span>
        </div>
      </div>

      {/* Results list */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-8 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="font-semibold text-slate-800 dark:text-slate-200">
            Aramanızla eşleşen terim bulunamadı
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Farklı bir anahtar kelime deneyin veya kategori filtresini "Tümü" yapın.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.term}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.term}
                  </h2>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                    {item.categoryLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.shortDef}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800/80">
                  <strong className="text-slate-700 dark:text-slate-300">Günlük benzetme:</strong>{' '}
                  {item.analogy}
                </p>
              </div>
              {item.category !== 'genel' && (
                <div className="pt-1">
                  <a
                    href={`#${item.category}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    {item.categoryLabel} rehberine git
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
