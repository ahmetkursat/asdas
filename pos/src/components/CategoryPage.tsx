import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sliders,
  Layers,
  Volume2,
  Zap,
  Wind,
  Grid3X3,
  Box,
  ShieldCheck,
  Droplets,
  Clock,
  Wifi,
  Snowflake,
  Maximize2,
  Sun,
  LayoutGrid,
  Leaf,
  BatteryCharging,
  Flame,
  Sparkles,
  Filter,
  Ruler,
  Thermometer,
  Tv,
  Activity,
  Cable,
  Smartphone,
  Radio,
  Monitor,
  Cpu,
  Tag,
  Calculator,
  Calendar,
} from 'lucide-react';
import type { CategoryData, PriorityLevel } from '../types/guide';
import { categories, getPriorityCounts } from '../data';
import { CategoryTechnicalVisual, PriorityDistributionBar } from './CategoryVisuals';

interface CategoryPageProps {
  data: CategoryData;
  highlightFeatureId?: string | null;
}

const PRIORITY_META: Record<
  PriorityLevel,
  { label: string; textClass: string; bgClass: string; borderClass: string }
> = {
  SART: {
    label: 'ŞART',
    textClass: 'text-emerald-800 dark:text-emerald-300',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/45',
    borderClass: 'border-emerald-200/90 dark:border-emerald-800/80',
  },
  OLSA_IYI: {
    label: 'OLSA İYİ',
    textClass: 'text-amber-800 dark:text-amber-300',
    bgClass: 'bg-amber-50 dark:bg-amber-950/45',
    borderClass: 'border-amber-200/90 dark:border-amber-800/80',
  },
  GEREKSIZ: {
    label: 'GEREKSİZ OLABİLİR',
    textClass: 'text-slate-700 dark:text-slate-300',
    bgClass: 'bg-slate-100 dark:bg-slate-800/70',
    borderClass: 'border-slate-200/90 dark:border-slate-700/80',
  },
};

function renderFeatureIcon(key: string) {
  const cls = 'w-4 h-4 shrink-0';
  switch (key) {
    case 'layers': return <Layers className={cls} />;
    case 'volume': return <Volume2 className={cls} />;
    case 'sliders': return <Sliders className={cls} />;
    case 'zap': return <Zap className={cls} />;
    case 'wind': return <Wind className={cls} />;
    case 'grid': return <Grid3X3 className={cls} />;
    case 'box': return <Box className={cls} />;
    case 'shield': return <ShieldCheck className={cls} />;
    case 'droplets': return <Droplets className={cls} />;
    case 'clock': return <Clock className={cls} />;
    case 'wifi': return <Wifi className={cls} />;
    case 'snowflake': return <Snowflake className={cls} />;
    case 'maximize': return <Maximize2 className={cls} />;
    case 'sun': return <Sun className={cls} />;
    case 'layout': return <LayoutGrid className={cls} />;
    case 'leaf': return <Leaf className={cls} />;
    case 'battery': return <BatteryCharging className={cls} />;
    case 'flame': return <Flame className={cls} />;
    case 'sparkles': return <Sparkles className={cls} />;
    case 'filter': return <Filter className={cls} />;
    case 'ruler': return <Ruler className={cls} />;
    case 'thermometer': return <Thermometer className={cls} />;
    case 'tv': return <Tv className={cls} />;
    case 'activity': return <Activity className={cls} />;
    case 'cable': return <Cable className={cls} />;
    case 'smartphone': return <Smartphone className={cls} />;
    case 'radio': return <Radio className={cls} />;
    case 'monitor': return <Monitor className={cls} />;
    case 'cpu': return <Cpu className={cls} />;
    case 'tag': return <Tag className={cls} />;
    default: return <Sliders className={cls} />;
  }
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ data, highlightFeatureId }) => {
  const [openFeatureIds, setOpenFeatureIds] = useState<Record<string, boolean>>(() => ({
    [data.features[0]?.id ?? '']: true,
  }));
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'ALL'>('ALL');

  // Reset default opened accordion when switching categories
  useEffect(() => {
    const firstId = highlightFeatureId || data.features[0]?.id;
    setOpenFeatureIds(firstId ? { [firstId]: true } : {});
    setOpenFaqIdx(0);
    setPriorityFilter('ALL');

    if (highlightFeatureId) {
      window.setTimeout(() => {
        const el = document.getElementById(`detay-${highlightFeatureId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [data.id, data.features, highlightFeatureId]);

  const priorityCounts = useMemo(() => getPriorityCounts(data.features), [data.features]);

  const rankedFeatures = useMemo(() => {
    const order: Record<PriorityLevel, number> = { SART: 0, OLSA_IYI: 1, GEREKSIZ: 2 };
    return [...data.features].sort((a, b) => order[a.priority] - order[b.priority]);
  }, [data.features]);

  const filteredDetailFeatures = useMemo(() => {
    if (priorityFilter === 'ALL') return rankedFeatures;
    return rankedFeatures.filter((f) => f.priority === priorityFilter);
  }, [rankedFeatures, priorityFilter]);

  const jumpToFeature = (featureId: string) => {
    setPriorityFilter('ALL');
    setOpenFeatureIds((prev) => ({ ...prev, [featureId]: true }));
    window.setTimeout(() => {
      const target = document.getElementById(`detay-${featureId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const toggleFeature = (id: string) => {
    setOpenFeatureIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const otherCategories = categories.filter((c) => c.id !== data.id);

  return (
    <article className="space-y-10 sm:space-y-12">
      {/* 1. Eyebrow + 2. H1 + 3. Cevap Paragrafı */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span
            className="w-2 h-2 rounded-xs shrink-0"
            style={{ backgroundColor: data.accentColor }}
            aria-hidden="true"
          />
          <span>{data.eyebrow}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.18] max-w-4xl">
          {data.h1}
        </h1>

        <p className="text-base sm:text-[17px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
          {data.answerParagraph}
        </p>
      </header>

      {/* 4. Rakam Kartları (4-5 adet, büyük sayı + küçük etiket) */}
      <section aria-label="Özet teknik göstergeler">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {data.stats.map((st) => {
            const displayVal =
              st.isDynamicCount === 'features'
                ? String(data.features.length)
                : st.isDynamicCount === 'comparisons'
                  ? String(data.comparisons.length)
                  : st.value;
            return (
              <div
                key={st.label}
                className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {st.label}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-2">
                  {displayVal}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-snug">
                  {st.sublabel}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Görsel Dağılım Grafiği + Kategoriye Özel 2. Görsel */}
      <section className="space-y-4" aria-label="Önem dağılımı ve teknik şema">
        <PriorityDistributionBar counts={priorityCounts} />
        <CategoryTechnicalVisual categoryId={data.id} />
      </section>

      {/* 6. Sıralı Özellik Listesi (1., 2., 3. numaralı, önem sırasına göre) */}
      <section className="space-y-4" aria-labelledby="sirali-ozellikler-baslik">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="sirali-ozellikler-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Önem Sırasına Göre {data.shortTitle} Özellikleri
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Herhangi bir satıra tıklayarak alttaki detaylı açıklamaya doğrudan atlayabilirsiniz.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {rankedFeatures.length} temel başlık
          </span>
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-200/75 dark:divide-slate-800/80">
          {rankedFeatures.map((feat, index) => {
            const pMeta = PRIORITY_META[feat.priority];
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => jumpToFeature(feat.id)}
                className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <span className="text-xs font-mono font-bold tabular-nums text-slate-400 dark:text-slate-500 w-6 shrink-0 mt-0.5 sm:mt-0">
                    {index + 1}.
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-0">
                    {renderFeatureIcon(feat.iconKey)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {feat.subGroup && (
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1.5">
                          [{feat.subGroup}]
                        </span>
                      )}
                      {feat.name}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 pl-9 sm:pl-0 shrink-0 text-xs">
                  <span
                    className={`px-2 py-0.5 rounded-md border font-semibold whitespace-nowrap ${pMeta.bgClass} ${pMeta.textClass} ${pMeta.borderClass}`}
                  >
                    {pMeta.label}
                  </span>
                  <span
                    className="font-mono font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
                    title={feat.priceNote}
                  >
                    {feat.priceImpact}
                  </span>
                  <span
                    className={`font-medium whitespace-nowrap ${
                      feat.deltaType === 'positive'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : feat.deltaType === 'negative'
                          ? 'text-rose-700 dark:text-rose-400'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {feat.deltaLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 7. Özellik Detay Kartları (Akordeon - 5 alt başlık) + Uzman İpuçları */}
      <section className="space-y-5" aria-labelledby="ozellik-detaylari-baslik">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="ozellik-detaylari-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Özellik Detay Kartları: "Bu Özellik Bana Lazım mı?"
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Her teknik özellik için günlük benzetme, sayısal karşılık ve pazarlama tuzağı analizi.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-xl">
            {(
              [
                { id: 'ALL', label: `Tümü (${rankedFeatures.length})` },
                { id: 'SART', label: `Şart (${priorityCounts.SART})` },
                { id: 'OLSA_IYI', label: `Olsa İyi (${priorityCounts.OLSA_IYI})` },
                { id: 'GEREKSIZ', label: `Gereksiz (${priorityCounts.GEREKSIZ})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPriorityFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  priorityFilter === tab.id
                    ? 'bg-white dark:bg-[#121A26] text-slate-900 dark:text-slate-100 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredDetailFeatures.map((feat) => {
            const isOpen = Boolean(openFeatureIds[feat.id]);
            const pMeta = PRIORITY_META[feat.priority];
            return (
              <div
                key={feat.id}
                id={`detay-${feat.id}`}
                className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden scroll-mt-24"
              >
                <button
                  type="button"
                  onClick={() => toggleFeature(feat.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${feat.id}`}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <span className="text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-0">
                      {renderFeatureIcon(feat.iconKey)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                        {feat.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className={`font-semibold ${pMeta.textClass}`}>{pMeta.label}</span>
                        <span aria-hidden="true">·</span>
                        <span>Fiyat etkisi: {feat.priceImpact} ({feat.priceNote})</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`panel-${feat.id}`}
                    className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Nedir?
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{feat.whatIsIt}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Pratikte ne fark yaratır?
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {feat.practicalDifference}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Rakamlar ne anlama geliyor?
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed tabular-nums">
                        {feat.numbersExplained}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        Kimlere gerekli? ({pMeta.label})
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {feat.whoNeedsIt}
                      </p>
                    </div>

                    <div className="md:col-span-2 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="text-xs font-bold text-rose-700 dark:text-rose-400 mb-1">
                        Pazarlama tuzağı var mı?
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {feat.marketingTrap}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Uzman İpuçları (en az 3 kutu) */}
        <div className="pt-2 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Danışmandan {data.expertTips.length} Pratik İpucu
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.expertTips.map((tip) => (
              <div
                key={tip.title}
                className="bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/80 dark:border-blue-900/70 rounded-2xl p-4 sm:p-5 space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" />
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {tip.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Karşılaştırma Tabloları (A / B / Fark sütunlu) */}
      <section className="space-y-6" aria-labelledby="karsilastirmalar-baslik">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="karsilastirmalar-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Karşılaştırma Tabloları ({data.comparisons.length} Kritik İkilem)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Mağazada en çok kararsız kalınan seçeneklerin somut "A / B / Fark" kıyaslaması.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {data.comparisons.map((table) => (
            <div
              key={table.id}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {table.title}
                </h3>
              </div>

              <div className="table-scroll overflow-x-auto">
                <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50/90 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
                      <th className="py-3 px-4 w-[20%]">Özellik</th>
                      <th className="py-3 px-4 w-[27%]">{table.optionALabel}</th>
                      <th className="py-3 px-4 w-[27%]">{table.optionBLabel}</th>
                      <th className="py-3 px-4 w-[26%]">Fark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                    {table.rows.map((row) => (
                      <tr key={row.criterion} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                          {row.criterion}
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">
                          {row.optionA}
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">
                          {row.optionB}
                        </td>
                        <td
                          className={`py-3 px-4 font-medium ${
                            row.diffTone === 'b' || row.diffTone === 'a'
                              ? 'text-blue-700 dark:text-blue-400'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {row.diff}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-5 py-3.5 bg-slate-50/80 dark:bg-slate-900/50 border-t border-slate-200/80 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {table.conclusion}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Bütçe Kademeleri Tablosu */}
      <section className="space-y-4" aria-labelledby="butce-kademeleri-baslik">
        <div>
          <h2 id="butce-kademeleri-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Bütçe Kademeleri: Hangi Segmentte Ne Beklemeli?
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{data.budgetNote}</p>
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="table-scroll overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
                  <th className="py-3.5 px-4 w-[18%] text-xs font-bold text-slate-500 dark:text-slate-400">
                    Kriter
                  </th>
                  {data.budgetTiers.map((t) => (
                    <th key={t.tier} className="py-3.5 px-4 w-[27.3%] align-top">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{t.tier}</div>
                      <div className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                        {t.audience}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-emerald-800 dark:text-emerald-400 align-top">
                    Beklenmesi gerekenler
                  </td>
                  {data.budgetTiers.map((t) => (
                    <td key={t.tier} className="py-3.5 px-4 text-slate-700 dark:text-slate-300 align-top leading-relaxed">
                      {t.expect}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300 align-top">
                    Vazgeçilebilecekler
                  </td>
                  {data.budgetTiers.map((t) => (
                    <td key={t.tier} className="py-3.5 px-4 text-slate-600 dark:text-slate-400 align-top leading-relaxed">
                      {t.skip}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-rose-700 dark:text-rose-400 align-top">
                    Tipik tuzak
                  </td>
                  {data.budgetTiers.map((t) => (
                    <td key={t.tier} className="py-3.5 px-4 text-slate-700 dark:text-slate-300 align-top leading-relaxed">
                      {t.typicalTrap}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Son Gelişmeler / Teknoloji Geçişleri */}
      <section className="space-y-4" aria-labelledby="teknoloji-gecisleri-baslik">
        <div>
          <h2 id="teknoloji-gecisleri-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Son Gelişmeler ve Teknoloji Geçişleri (2026)
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pazarda eskiyen standartlar ve artık yeni normal hâline gelen teknolojiler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.techTransitions.map((tr) => (
            <div
              key={tr.id}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                <span className="text-slate-500 dark:text-slate-400">{renderFeatureIcon(tr.iconKey)}</span>
                <span className="text-slate-500 dark:text-slate-400 line-through decoration-slate-400/70 font-medium">
                  {tr.from}
                </span>
                <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="text-slate-900 dark:text-slate-100">{tr.to}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {tr.whyItMatters}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Pazarlama Tuzakları Listesi */}
      <section className="space-y-4" aria-labelledby="pazarlama-tuzaklari-baslik">
        <div>
          <h2 id="pazarlama-tuzaklari-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Mağazada Dikkat: Pazarlama Tuzakları ({data.marketingTraps.length} Madde)
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Broşürlerde sık parlatılan ama günlük hayatta fiyat farkını nadiren hak eden detaylar.
          </p>
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl divide-y divide-slate-200/75 dark:divide-slate-800/80">
          {data.marketingTraps.map((trap) => (
            <div key={trap.title} className="p-4 sm:p-5 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {trap.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {trap.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Bana Hangisi Uygun? Profil Kartları */}
      <section className="space-y-4" aria-labelledby="profil-kartlari-baslik">
        <div>
          <h2 id="profil-kartlari-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Bana Hangisi Uygun? Hane Profillerine Göre Özet
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ev düzeninize en yakın profili seçin ve odaklanmanız gereken çekirdek özellikleri görün.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.profiles.map((p) => (
            <div
              key={p.profile}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {p.profile}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {p.summary}
                </p>
              </div>
              <ul className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {p.focusSpecs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Satın Almadan Önce Kontrol Listesi & Sık Yapılan 5 Hata */}
      <section className="space-y-5" aria-labelledby="satin-almadan-once-baslik">
        <h2 id="satin-almadan-once-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          Satın Almadan Önce Kontrol Listesi ve Sık Yapılan 5 Hata
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.preBuyChecklist.map((grp) => (
            <div
              key={grp.title}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{grp.title}</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {grp.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <h3 className="text-base font-bold text-rose-700 dark:text-rose-400">
            Bu Kategoride Sık Yapılan 5 Hata
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.commonMistakes.map((m, idx) => (
              <li key={m.title} className="flex items-start gap-3">
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {idx + 1}. {m.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 14. SSS Bloğu (Akordeon - JSON-LD ile birebir senkron) */}
      <section className="space-y-4" aria-labelledby="sss-baslik">
        <div>
          <h2 id="sss-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Sıkça Sorulan Sorular ({data.faqs.length} Soru)
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Çeyiz alışverişinde en sık aranan sorulara kısa ve net yanıtlar.
          </p>
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800 overflow-hidden">
          {data.faqs.map((faq, idx) => {
            const open = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      open ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-5 pb-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
                    <p>{faq.answer}</p>
                    {faq.relatedHash && faq.relatedLabel && (
                      <a
                        href={faq.relatedHash}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                      >
                        {faq.relatedLabel} →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 15. İlgili Bağlantılar */}
      <section className="space-y-3" aria-labelledby="ilgili-baglantilar-baslik">
        <h2 id="ilgili-baglantilar-baslik" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Diğer Çeyiz Rehberleri
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {otherCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="p-4 rounded-xl bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors space-y-1"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {cat.shortTitle}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {cat.features.length} özellik · {cat.comparisons.length} karşılaştırma
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 16. Son Güncelleme Damgası */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-y border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>
            <strong className="text-slate-700 dark:text-slate-300">Son güncelleme: Aralık 2026</strong>{' '}
            · Enerji etiketleri, EPDK tarifeleri ve standart ölçüler 2026 itibarıyla doğrulanmıştır.
          </span>
        </div>
        <a href="#liste" className="font-semibold text-blue-700 dark:text-blue-400 hover:underline">
          Alışveriş kontrol listesine geç →
        </a>
      </div>

      {/* 17. "Sen de hesapla" Çağrı Kutusu */}
      <section className="bg-slate-900 dark:bg-[#162032] text-white rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-blue-300">İnteraktif Araçlar · Ücretsiz & Sunucusuz</div>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">Sen de Hesapla ve Kararını Netleştir</h2>
          </div>
          <a
            href="#araclar"
            className="text-xs sm:text-sm font-semibold text-blue-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Tüm araçları gör →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {data.recommendedTools.map((tool) => (
            <a
              key={tool.toolId}
              href={tool.hash}
              className="p-4 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Calculator className="w-4 h-4 text-blue-300 shrink-0" />
                  <span>{tool.title}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{tool.desc}</p>
              </div>
              <span className="text-xs font-semibold text-blue-300">Aracı aç →</span>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
};
