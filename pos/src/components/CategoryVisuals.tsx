import React from 'react';
import type { CategoryId, PriorityLevel } from '../types/guide';

interface DistributionBarProps {
  title?: string;
  counts: Record<PriorityLevel, number>;
}

export const PriorityDistributionBar: React.FC<DistributionBarProps> = ({
  title = 'Bu kategorideki özelliklerin önem dağılımı',
  counts,
}) => {
  const total = counts.SART + counts.OLSA_IYI + counts.GEREKSIZ || 1;
  const pSart = Math.round((counts.SART / total) * 100);
  const pOlsa = Math.round((counts.OLSA_IYI / total) * 100);
  const pGereksiz = Math.max(0, 100 - pSart - pOlsa);

  return (
    <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">{title}</h2>
        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          Toplam {total} özellik
        </span>
      </div>

      <div
        className="w-full h-3.5 rounded-lg overflow-hidden flex bg-slate-100 dark:bg-slate-800"
        role="img"
        aria-label={`Önem dağılımı: ${counts.SART} şart, ${counts.OLSA_IYI} olsa iyi, ${counts.GEREKSIZ} gereksiz olabilir`}
      >
        {counts.SART > 0 && (
          <div
            style={{ width: `${(counts.SART / total) * 100}%` }}
            className="bg-emerald-600 dark:bg-emerald-500 h-full transition-all duration-300"
          />
        )}
        {counts.OLSA_IYI > 0 && (
          <div
            style={{ width: `${(counts.OLSA_IYI / total) * 100}%` }}
            className="bg-amber-500 dark:bg-amber-400 h-full transition-all duration-300"
          />
        )}
        {counts.GEREKSIZ > 0 && (
          <div
            style={{ width: `${(counts.GEREKSIZ / total) * 100}%` }}
            className="bg-slate-400 dark:bg-slate-500 h-full transition-all duration-300"
          />
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-emerald-600 dark:bg-emerald-500 shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">ŞART</span>
          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {counts.SART} özellik (%{pSart})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-amber-500 dark:bg-amber-400 shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">OLSA İYİ</span>
          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {counts.OLSA_IYI} özellik (%{pOlsa})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-slate-400 dark:bg-slate-500 shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">GEREKSİZ OLABİLİR</span>
          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {counts.GEREKSIZ} özellik (%{pGereksiz})
          </span>
        </div>
      </div>
    </div>
  );
};

export const CategoryTechnicalVisual: React.FC<{ categoryId: CategoryId }> = ({ categoryId }) => {
  if (categoryId === 'televizyon') {
    const sizes = [
      { inch: 85, w: 188, h: 106, dist: '3,8–4,5 m', color: 'stroke-slate-400 dark:stroke-slate-600' },
      { inch: 75, w: 166, h: 93, dist: '3,3–4,0 m', color: 'stroke-slate-500 dark:stroke-slate-500' },
      { inch: 65, w: 145, h: 82, dist: '2,6–3,5 m', color: 'stroke-rose-600 dark:stroke-rose-400' },
      { inch: 55, w: 123, h: 69, dist: '2,1–2,8 m', color: 'stroke-blue-600 dark:stroke-blue-400' },
      { inch: 50, w: 111, h: 63, dist: '1,9–2,5 m', color: 'stroke-slate-500 dark:stroke-slate-500' },
      { inch: 43, w: 96, h: 54, dist: '1,6–2,1 m', color: 'stroke-slate-400 dark:stroke-slate-600' },
    ];

    return (
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            43" – 85" Ölçekli Ekran Silüetleri ve 4K Oturma Mesafesi Şeridi
          </h3>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            55" → 65" = +%39,6 alan
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 205" className="w-full h-auto" role="img" aria-label="43 inçten 85 inçe kadar ölçekli televizyon ekran karşılaştırması">
              <rect x="0" y="0" width="360" height="205" rx="10" className="fill-slate-50 dark:fill-slate-900/70" />
              {sizes.map((s) => {
                const scale = 1.68;
                const rw = s.w * scale;
                const rh = s.h * scale;
                const x = 18;
                const y = 190 - rh;
                const isHighlight = s.inch === 65 || s.inch === 55;
                return (
                  <g key={s.inch}>
                    <rect
                      x={x}
                      y={y}
                      width={rw}
                      height={rh}
                      rx="3"
                      className={`${s.color} ${
                        s.inch === 65
                          ? 'fill-rose-500/10 dark:fill-rose-500/15'
                          : s.inch === 55
                            ? 'fill-blue-500/10 dark:fill-blue-500/15'
                            : 'fill-transparent'
                      }`}
                      strokeWidth={isHighlight ? 2 : 1.2}
                      strokeDasharray={isHighlight ? undefined : '4 3'}
                    />
                    <text
                      x={x + rw - 6}
                      y={y + 13}
                      textAnchor="end"
                      className={`text-[10px] font-mono font-semibold ${
                        s.inch === 65
                          ? 'fill-rose-700 dark:fill-rose-300'
                          : s.inch === 55
                            ? 'fill-blue-700 dark:fill-blue-300'
                            : 'fill-slate-500 dark:fill-slate-400'
                      }`}
                    >
                      {s.inch}" ({s.w}×{s.h} cm)
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              4K Oturma Mesafesi Şeridi
            </div>
            {[
              { size: '43" – 50"', range: '1,7 – 2,4 m', pct: 38, note: 'Küçük oda / yatak odası' },
              { size: '55" (139 cm)', range: '2,1 – 2,8 m', pct: 56, note: 'Standart salon başlangıcı', active: 'blue' },
              { size: '65" (164 cm)', range: '2,6 – 3,5 m', pct: 74, note: 'Yeni evli salonlarda en popüler', active: 'rose' },
              { size: '75" (189 cm)', range: '3,2 – 4,1 m', pct: 88, note: 'Geniş salon / sinema keyfi' },
              { size: '85" (215 cm)', range: '3,8 – 4,8 m', pct: 100, note: 'Çok büyük salonlar' },
            ].map((item) => (
              <div key={item.size} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{item.size}</span>
                  <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">{item.range}</span>
                </div>
                <div className="h-2 rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    style={{ width: `${item.pct}%` }}
                    className={`h-full rounded ${
                      item.active === 'rose'
                        ? 'bg-rose-600 dark:bg-rose-500'
                        : item.active === 'blue'
                          ? 'bg-blue-600 dark:bg-blue-500'
                          : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (categoryId === 'buzdolabi') {
    return (
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Kesit Şeması: Statik · Low Frost · Full No Frost (+ Dual Cooling)
          </h3>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Hava dolaşımı ve buzlanma farkı
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'Statik Soğutma',
              tag: 'Eski Tip · Buz Çözdürme Gerekir',
              frost: 'Arka duvarda kalın buz tabakası oluşur',
              flow: 'Fan yok; soğuk hava yerçekimiyle çöker (raflar arası ısı farkı)',
              svg: (
                <svg viewBox="0 0 180 140" className="w-full h-36">
                  <rect x="35" y="10" width="110" height="120" rx="8" className="fill-slate-50 dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                  <line x1="35" y1="86" x2="145" y2="86" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                  <rect x="131" y="16" width="10" height="62" rx="3" className="fill-sky-300/70 dark:fill-sky-500/40" />
                  <rect x="40" y="92" width="100" height="32" rx="3" className="fill-sky-300/60 dark:fill-sky-500/35" />
                  <text x="90" y="52" textAnchor="middle" className="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">Soğutucu</text>
                  <text x="90" y="112" textAnchor="middle" className="text-[10px] font-semibold fill-sky-900 dark:fill-sky-200">Buzlanma / Kar</text>
                </svg>
              ),
            },
            {
              title: 'Low Frost',
              tag: 'Ara Sistem · Daha Az Buzlanma',
              frost: 'Gizli borular karlanmayı azaltır ama sıfırlamaz',
              flow: 'Fan yok; yılda 1 kez buz çözme yine gerekebilir',
              svg: (
                <svg viewBox="0 0 180 140" className="w-full h-36">
                  <rect x="35" y="10" width="110" height="120" rx="8" className="fill-slate-50 dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                  <line x1="35" y1="86" x2="145" y2="86" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                  <rect x="39" y="90" width="102" height="36" rx="4" className="fill-none stroke-sky-500/70" strokeWidth="2" strokeDasharray="4 3" />
                  <text x="90" y="52" textAnchor="middle" className="text-[10px] font-semibold fill-slate-600 dark:fill-slate-300">Nemli Soğutucu</text>
                  <text x="90" y="112" textAnchor="middle" className="text-[10px] font-semibold fill-sky-700 dark:fill-sky-300">İnce Kırağı</text>
                </svg>
              ),
            },
            {
              title: 'Full No Frost + Dual Cooling',
              tag: '2026 Standart · Sıfır Buzlanma',
              frost: 'İki ayrı fan ve devre; karlanma sıfır',
              flow: 'Kokular karışmaz, sebzelik nemi korunur',
              svg: (
                <svg viewBox="0 0 180 140" className="w-full h-36">
                  <rect x="35" y="10" width="110" height="120" rx="8" className="fill-sky-50/70 dark:fill-sky-950/30 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
                  <line x1="35" y1="84" x2="145" y2="84" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
                  <circle cx="90" cy="46" r="18" className="fill-none stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.6" strokeDasharray="5 3" />
                  <circle cx="90" cy="107" r="13" className="fill-none stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.6" strokeDasharray="4 3" />
                  <text x="90" y="49" textAnchor="middle" className="text-[9px] font-bold fill-sky-800 dark:fill-sky-200">Devre 1</text>
                  <text x="90" y="110" textAnchor="middle" className="text-[9px] font-bold fill-blue-800 dark:fill-blue-200">Devre 2</text>
                </svg>
              ),
            },
          ].map((card) => (
            <div key={card.title} className="rounded-xl bg-slate-50/80 dark:bg-slate-900/50 p-4 border border-slate-200/70 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{card.title}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{card.tag}</div>
              {card.svg}
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{card.frost}.</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{card.flow}.</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (categoryId === 'ankastre-set') {
    return (
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Türkiye Standart 60 cm Ankastre Niş ve Güvenlik Mesafesi Şeması
          </h3>
          <span className="text-xs font-mono text-amber-700 dark:text-amber-400">
            Kesim öncesi model montaj föyünü doğrulayın
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 420 250" className="w-full h-auto" role="img" aria-label="Ankastre davlumbaz, ocak tezgah kesimi ve fırın dolap nişi ölçü şeması">
              <rect x="0" y="0" width="420" height="250" rx="10" className="fill-slate-50 dark:fill-slate-900/70" />
              {/* Hood */}
              <path d="M165 18 L255 18 L275 56 L145 56 Z" className="fill-slate-200 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-500" strokeWidth="1.8" />
              <text x="210" y="42" textAnchor="middle" className="text-[11px] font-semibold fill-slate-800 dark:fill-slate-200">Davlumbaz (≥60 cm)</text>

              {/* Clearance arrows */}
              <line x1="210" y1="58" x2="210" y2="124" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="220" y="75" width="175" height="36" rx="6" className="fill-amber-50 dark:fill-amber-950/60 stroke-amber-300 dark:stroke-amber-700" strokeWidth="1" />
              <text x="228" y="90" className="text-[10px] font-bold fill-amber-900 dark:fill-amber-200">Gazlı: min. 65 cm</text>
              <text x="228" y="104" className="text-[10px] font-medium fill-amber-800 dark:fill-amber-300">İndüksiyon: 50–60 cm</text>

              {/* Countertop */}
              <rect x="40" y="126" width="340" height="12" rx="2" className="fill-slate-300 dark:fill-slate-700" />
              {/* Hob cut-out */}
              <rect x="148" y="122" width="124" height="8" rx="2" className="fill-amber-600 dark:fill-amber-500" />
              <text x="136" y="119" textAnchor="end" className="text-[10px] font-mono font-semibold fill-slate-700 dark:fill-slate-300">Ocak Kesimi: 56×49 cm</text>

              {/* Base Cabinet + Oven Niche */}
              <rect x="40" y="138" width="340" height="96" className="fill-white dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <rect x="150" y="148" width="120" height="78" rx="4" className="fill-amber-500/10 dark:fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
              <text x="210" y="177" textAnchor="middle" className="text-[11px] font-bold fill-slate-900 dark:fill-slate-100">Fırın Nişi</text>
              <text x="210" y="193" textAnchor="middle" className="text-[10px] font-mono fill-amber-800 dark:fill-amber-300">G: 56–56,8 cm</text>
              <text x="210" y="206" textAnchor="middle" className="text-[10px] font-mono fill-amber-800 dark:fill-amber-300">Y: 59–60 · D: ≥55 cm</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <div className="font-semibold text-slate-900 dark:text-slate-100">1. Dış ölçü ≠ Kesim ölçüsü</div>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                60 cm ocağın camı ~59 cm’dir ama mermer boşluğu <strong>56×49 cm</strong> açılır.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
              <div className="font-semibold text-slate-900 dark:text-slate-100">2. Arka havalandırma payı</div>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Fırın dolabının arkasında ısı tahliyesi için açık hava boşluğu bırakılmalıdır.
              </p>
            </div>
            <a
              href="#araclar/ankastre-olcu"
              className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              Kendi mutfak ölçülerini kontrol et →
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (categoryId === 'bulasik-makinesi') {
    return (
      <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Kapasite ve Gövde Karşılaştırması: 45 cm Slim vs 60 cm Tam Boy
          </h3>
          <span className="text-xs font-mono text-teal-700 dark:text-teal-400">
            Aynı suyla ~%35–40 daha fazla bulaşık
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: '45 cm Slim (9–10 Kişilik)',
              widthPx: 75,
              baskets: '2 Sepet (Dar)',
              fit: 'Günlük tabaklar sığar; büyük tencere ve fırın tepsisi zorlar.',
              highlight: false,
            },
            {
              title: '60 cm Tam Boy (12 Kişilik)',
              widthPx: 100,
              baskets: '2 Sepet + Alt Kaşıklık',
              fit: 'Büyük tencere ve tepsiler sığar; alt kaşıklık biraz yer tutar.',
              highlight: false,
            },
            {
              title: '60 cm Tam Boy (13–14 Kişilik)',
              widthPx: 100,
              baskets: '2 Sepet + 3. Çekmece',
              fit: 'Alt sepet tamamen tencere/tabaklara kalır; çiftler için en ferah düzen.',
              highlight: true,
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`rounded-xl p-4 border ${
                item.highlight
                  ? 'bg-teal-50/50 dark:bg-teal-950/20 border-teal-300 dark:border-teal-800'
                  : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">{item.baskets}</div>
              <svg viewBox="0 0 140 92" className="w-full h-24">
                <rect
                  x={(140 - item.widthPx) / 2}
                  y="6"
                  width={item.widthPx}
                  height="80"
                  rx="6"
                  className={
                    item.highlight
                      ? 'fill-white dark:fill-slate-900 stroke-teal-600 dark:stroke-teal-400'
                      : 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600'
                  }
                  strokeWidth="2"
                />
                {item.highlight && (
                  <rect
                    x={(140 - item.widthPx) / 2 + 6}
                    y="12"
                    width={item.widthPx - 12}
                    height="10"
                    rx="2"
                    className="fill-teal-500/30 stroke-teal-600"
                    strokeWidth="1"
                  />
                )}
                <rect
                  x={(140 - item.widthPx) / 2 + 6}
                  y={item.highlight ? 26 : 16}
                  width={item.widthPx - 12}
                  height="22"
                  rx="2"
                  className="fill-slate-200/70 dark:fill-slate-700/70"
                />
                <rect
                  x={(140 - item.widthPx) / 2 + 6}
                  y="52"
                  width={item.widthPx - 12}
                  height="28"
                  rx="2"
                  className="fill-slate-300/70 dark:fill-slate-600/60"
                />
              </svg>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{item.fit}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Kurutma Makinesi
  return (
    <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Tambur Doluluk ve Kapasite Eşleştirme Görseli (8 kg · 9 kg · 10 kg)
        </h3>
        <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400">
          Boş hava payı = daha az kırışıklık
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            kg: '8 kg',
            fill: 72,
            who: '1–2 Kişilik Çift',
            desc: '7–8 kg çamaşır makinesiyle uyumlu. Çift kişilik nevresimde tambur tam dolar.',
            highlight: false,
          },
          {
            kg: '9 kg',
            fill: 58,
            who: 'Çeyiz İçin En Dengeli',
            desc: '9 kg çamaşır makinesinin tüm yükünü tek seferde ve ferah hava boşluğuyla az kırıştırarak kurutur.',
            highlight: true,
          },
          {
            kg: '10 kg',
            fill: 48,
            who: 'Çocuklu / Yoğun Kullanım',
            desc: 'Kalın kışlık nevresimler, havlular ve sık yıkama yapan geniş aileler için maksimum hacim.',
            highlight: false,
          },
        ].map((d) => (
          <div
            key={d.kg}
            className={`rounded-xl p-4 border ${
              d.highlight
                ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-300 dark:border-indigo-800'
                : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800'
            }`}
          >
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-base font-bold font-mono text-slate-900 dark:text-slate-100">{d.kg}</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{d.who}</span>
            </div>
            <svg viewBox="0 0 120 96" className="w-full h-24">
              <circle
                cx="60"
                cy="48"
                r="38"
                className={
                  d.highlight
                    ? 'fill-white dark:fill-slate-900 stroke-indigo-600 dark:stroke-indigo-400'
                    : 'fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600'
                }
                strokeWidth="3"
              />
              <clipPath id={`drum-${d.kg}`}>
                <circle cx="60" cy="48" r="34" />
              </clipPath>
              <rect
                x="24"
                y={84 - (d.fill / 100) * 68}
                width="72"
                height={(d.fill / 100) * 68}
                clipPath={`url(#drum-${d.kg})`}
                className={d.highlight ? 'fill-indigo-500/30 dark:fill-indigo-400/30' : 'fill-slate-300/70 dark:fill-slate-700/70'}
              />
              <text x="60" y="36" textAnchor="middle" className="text-[9px] font-mono fill-slate-500 dark:fill-slate-400">
                Hava payı
              </text>
              <text x="60" y="66" textAnchor="middle" className="text-[10px] font-semibold fill-slate-800 dark:fill-slate-200">
                ~6 kg yük
              </text>
            </svg>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{d.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
