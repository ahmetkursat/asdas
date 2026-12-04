import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  Compass,
  Flame,
  Monitor,
  Ruler,
  Scale,
  Wallet,
  Calendar,
  CheckSquare,
  BookOpen,
} from 'lucide-react';
import { categories, getGlobalStats, getPriorityCounts, homeFaqs } from '../data';
import { PriorityDistributionBar } from './CategoryVisuals';

export const HomePage: React.FC = () => {
  const stats = getGlobalStats();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 1. Eyebrow · 2. H1 · 3. Cevap Paragrafı */}
      <header className="space-y-4">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          ÇeyizPusula · Bağımsız Beyaz Eşya & Elektronik Bilgi Paneli · Aralık 2026
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12] max-w-4xl">
          Mağazaya Gitmeden Önce Çeyiz Özelliklerini Netleştirin
        </h1>
        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
          Beyaz eşya ve televizyon etiketlerindeki teknik terimleri, "bu özellik bana gerçekten lazım mı?" sorusuna tarafsız yanıt vererek sadeleştiriyoruz. Marka reklamı veya satış baskısı olmadan bütçenize en uygun donanımı kendiniz seçin.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#araclar/sihirbaz"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Bana Hangisi Uygun? Sihirbazı
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#liste"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#121A26] border border-slate-300 dark:border-slate-700 hover:border-blue-400 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <CheckSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            Çeyiz Kontrol Listesi ({stats.totalChecklist} madde)
          </a>
        </div>
      </header>

      {/* 4. Rakam Kartları (Tamamı dinamik hesaplanır) */}
      <section aria-label="Rehber özet metrikleri">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {[
            {
              label: 'Ana ürün rehberi',
              val: String(stats.totalCategories),
              sub: 'bulaşık, buzdolabı, ankastre, kurutma, TV',
            },
            {
              label: 'İncelenen teknik özellik',
              val: String(stats.totalFeatures),
              sub: 'şart / olsa iyi / gereksiz ayrımıyla',
            },
            {
              label: 'Karşılaştırma tablosu',
              val: String(stats.totalComparisons),
              sub: 'A / B / Fark ve net sonuç',
            },
            {
              label: 'İnteraktif araç',
              val: String(stats.totalTools),
              sub: 'sihirbaz, ölçüm, bütçe, sözlük',
            },
            {
              label: 'A–Z sözlük terimi',
              val: String(stats.totalGlossary),
              sub: 'günlük hayattan benzetmelerle',
            },
          ].map((card) => (
            <div
              key={card.label}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </div>
              <div className="text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-50 mt-2">
                {card.val}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-snug">
                {card.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Genel Önem Dağılımı Grafiği */}
      <PriorityDistributionBar
        title="Tüm çeyiz kategorilerindeki özelliklerin önem dağılımı"
        counts={stats.priorityCounts}
      />

      {/* 6. Sıralı 5 Kategori Rehber Paneli */}
      <section className="space-y-4" aria-labelledby="kategoriler-baslik">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="kategoriler-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              5 Ana Çeyiz Kategorisi
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Her kategori kendi teknik şemasına, önem sırasına, pazarlama tuzaklarına ve SSS bloğuna sahiptir.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800 overflow-hidden">
          {categories.map((cat, idx) => {
            const pc = getPriorityCounts(cat.features);
            const total = cat.features.length || 1;
            return (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="block p-5 hover:bg-slate-50/90 dark:hover:bg-slate-800/35 transition-colors group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="text-sm font-mono font-bold tabular-nums text-slate-400 mt-0.5 w-6 shrink-0">
                      0{idx + 1}.
                    </span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: cat.accentColor }}
                          aria-hidden="true"
                        />
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                          {cat.shortTitle}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {cat.menuDescription}
                      </p>
                      <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 pt-0.5">
                        {cat.features.length} özellik · {cat.comparisons.length} karşılaştırma · {cat.faqs.length} SSS
                      </div>
                    </div>
                  </div>

                  <div className="pl-9 md:pl-0 flex items-center gap-4 shrink-0">
                    <div className="w-36 hidden sm:block space-y-1">
                      <div className="h-2 rounded bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
                        <div style={{ width: `${(pc.SART / total) * 100}%` }} className="bg-emerald-600" />
                        <div style={{ width: `${(pc.OLSA_IYI / total) * 100}%` }} className="bg-amber-500" />
                        <div style={{ width: `${(pc.GEREKSIZ / total) * 100}%` }} className="bg-slate-400" />
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {pc.SART} şart · {pc.OLSA_IYI} iyi · {pc.GEREKSIZ} ops.
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">
                      Rehberi aç
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Türkiye 2026 Özeti (Teknoloji ve Mevzuat Geçişleri) */}
      <section className="space-y-4" aria-labelledby="tr-2026-baslik">
        <div>
          <h2 id="tr-2026-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Aralık 2026 Türkiye Pazarı: Bilmeniz Gereken 4 Kritik Güncelleme
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Satıcı söylemlerine değil güncel mevzuat ve gerçek teknik standartlara göre karar verin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              tag: 'Enerji Etiketi',
              title: 'Kurutma makinelerinde Temmuz 2025 yeni A–G etiketi',
              body: 'Buzdolabı, bulaşık ve TV’nin ardından kurutma makineleri de Temmuz 2025’te A–G ölçeğine geçti; ısı pompalı teknoloji pazar standardı oldu. Yalnızca ev tipi fırınlar hâlâ A+++–D ölçeğindedir.',
              link: '#kurutma-makinesi',
              linkLabel: 'Kurutma rehberini gör',
            },
            {
              tag: 'Elektrik Tarifesi (EPDK)',
              title: '2026 kademeli tarife ve 2027’de 3.000 kWh SKTT sınırı',
              body: 'Aylık 240 kWh üstü tüketim (~4,86 ₺/kWh) daha pahalıdır ve 1 Ocak 2027’de destekli yıllık sınır 3.000 kWh’e iniyor. 24 saat çalışan inverter buzdolabı ve ısı pompalı kurutma bu yüzden çok kritik.',
              link: '#araclar/isi-pompasi',
              linkLabel: 'Tasarruf hesaplayıcıyı aç',
            },
            {
              tag: 'Ankastre Ölçüleri',
              title: '60 cm ocak 60 cm değil, 56×49 cm kesime oturur',
              body: 'Türkiye mutfaklarında en pahalı tadilat hatası mermeri ürün montaj föyü gelmeden kestirmektir. Gazlı ocak üstünde davlumbaz mesafesi en az 65 cm olmalıdır.',
              link: '#araclar/ankastre-olcu',
              linkLabel: 'Ölçü kontrol aracını dene',
            },
            {
              tag: 'Türkiye Koşulları',
              title: 'Kireçli su, yaz sıcağı (SN–T) ve servis bekletme hakkı',
              body: 'Buzdolabında +43°C için SN–T iklim sınıfı, bulaşıkta ilk gün kireç/tuz sertlik ayarı ve çeyiz alımında faturadan değil kurulumdan garanti başlatma şartını yazılı teyit edin.',
              link: '#liste',
              linkLabel: 'Kontrol listesini aç',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">{item.tag}</div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.body}</p>
              </div>
              <a
                href={item.link}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                {item.linkLabel} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* İnteraktif Araçlar Vitrini ("Sen de hesapla") */}
      <section className="bg-slate-900 dark:bg-[#162032] text-white rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-blue-300">Sunucusuz · Anlık Hesaplama</div>
            <h2 className="text-xl sm:text-2xl font-bold mt-1">
              Sen de Hesapla: {stats.totalTools} İnteraktif Çeyiz Aracı
            </h2>
          </div>
          <a href="#araclar" className="text-xs sm:text-sm font-semibold text-blue-300 hover:text-white">
            Araçlar sayfasını aç →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { icon: <Compass className="w-4 h-4 text-blue-300" />, title: 'Bana Hangisi Uygun?', desc: '4–5 soruyla kişisel teknik liste', hash: '#araclar/sihirbaz' },
            { icon: <Monitor className="w-4 h-4 text-rose-300" />, title: 'TV Mesafe Hesaplayıcı', desc: 'Metreyi gir, inç ve cm ölçüsü al', hash: '#araclar/tv-mesafe' },
            { icon: <Scale className="w-4 h-4 text-teal-300" />, title: 'Yan Yana Karşılaştır', desc: 'Tüm ikilemleri tek tabloda gör', hash: '#araclar/karsilastir' },
            { icon: <Flame className="w-4 h-4 text-indigo-300" />, title: 'Isı Pompası Geri Ödeme', desc: '2026 kWh fiyatıyla amortisman', hash: '#araclar/isi-pompasi' },
            { icon: <Ruler className="w-4 h-4 text-amber-300" />, title: 'Ankastre Ölçü Kontrolü', desc: 'Dolap & mermer nişini test et', hash: '#araclar/ankastre-olcu' },
            { icon: <Wallet className="w-4 h-4 text-emerald-300" />, title: 'Çeyiz Bütçe Planlayıcı', desc: 'Kategori bazlı TL ve % dağılımı', hash: '#araclar/butce' },
            { icon: <Calculator className="w-4 h-4 text-sky-300" />, title: 'Çeyiz Kontrol Listesi', desc: 'İşaretlenebilir & yazdırılabilir', hash: '#liste' },
            { icon: <BookOpen className="w-4 h-4 text-slate-300" />, title: 'A–Z Terimler Sözlüğü', desc: `${stats.totalGlossary} terimde anlık arama`, hash: '#sozluk' },
          ].map((tool) => (
            <a
              key={tool.title}
              href={tool.hash}
              className="p-4 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 transition-colors space-y-1.5"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                {tool.icon}
                <span>{tool.title}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{tool.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Ana Sayfa SSS Bloğu */}
      <section className="space-y-4" aria-labelledby="ana-sss-baslik">
        <h2 id="ana-sss-baslik" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          Çeyiz Alışverişi Hakkında Sık Sorulan Sorular
        </h2>

        <div className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800 overflow-hidden">
          {homeFaqs.map((faq, idx) => {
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

      {/* Son Güncelleme Damgası */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>
            <strong className="text-slate-700 dark:text-slate-300">Son güncelleme: Aralık 2026</strong>{' '}
            · Tüm sayaçlar ve istatistikler site içeriğinden otomatik hesaplanır.
          </span>
        </div>
      </div>
    </div>
  );
};
