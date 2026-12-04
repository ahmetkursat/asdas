import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Compass,
  Monitor,
  Scale,
  Flame,
  Ruler,
  Wallet,
  RotateCcw,
} from 'lucide-react';
import { categories, categoryMap } from '../data';
import type { CategoryId } from '../types/guide';

export type ToolKey =
  | 'sihirbaz'
  | 'tv-mesafe'
  | 'karsilastir'
  | 'isi-pompasi'
  | 'ankastre-olcu'
  | 'butce';

interface ToolsPageProps {
  initialTool?: string;
  onNavigate: (hash: string) => void;
}

const TOOL_TABS: Array<{ id: ToolKey; label: string; shortDesc: string; icon: React.ReactNode }> = [
  {
    id: 'sihirbaz',
    label: 'Bana Hangisi Uygun?',
    shortDesc: '4–5 soruyla kişisel özellik önerisi',
    icon: <Compass className="w-4 h-4" />,
  },
  {
    id: 'tv-mesafe',
    label: 'TV Mesafe Hesaplayıcı',
    shortDesc: 'Koltuk mesafesine göre ideal inç',
    icon: <Monitor className="w-4 h-4" />,
  },
  {
    id: 'karsilastir',
    label: 'Karşılaştırma Aracı',
    shortDesc: 'İki seçeneği yan yana tablo ile gör',
    icon: <Scale className="w-4 h-4" />,
  },
  {
    id: 'isi-pompasi',
    label: 'Isı Pompası Geri Ödeme',
    shortDesc: '2026 kWh tarifesiyle amortisman',
    icon: <Flame className="w-4 h-4" />,
  },
  {
    id: 'ankastre-olcu',
    label: 'Ankastre Ölçü Kontrolü',
    shortDesc: 'Fırın, ocak ve davlumbaz niş testi',
    icon: <Ruler className="w-4 h-4" />,
  },
  {
    id: 'butce',
    label: 'Çeyiz Bütçe Planlayıcı',
    shortDesc: 'Toplam tutar ve yüzde dağılımı',
    icon: <Wallet className="w-4 h-4" />,
  },
];

/* 1. BANA HANGISI UYGUN WIZARD */
interface WizardQuestion {
  id: string;
  label: string;
  options: Array<{ value: string; label: string }>;
}

const WIZARD_QUESTIONS: Record<CategoryId, WizardQuestion[]> = {
  'bulasik-makinesi': [
    {
      id: 'mutfak',
      label: 'Mutfak düzeniniz nasıl?',
      options: [
        { value: 'acik', label: 'Açık (Amerikan) mutfak — ses önemli' },
        { value: 'kapali', label: 'Kapalı mutfak — kapı kapatılabiliyor' },
      ],
    },
    {
      id: 'yer',
      label: 'Makine için dolap boşluğunuz ve kurulum tipiniz?',
      options: [
        { value: 'solo60', label: '60 cm standart (Solo)' },
        { value: 'ankastre60', label: '60 cm (Tam / Yarı Ankastre)' },
        { value: 'dar45', label: 'Sadece 45 cm dar alan var' },
      ],
    },
    {
      id: 'plastik',
      label: 'Plastik saklama kabı / matara / biberon sık yıkar mısınız?',
      options: [
        { value: 'evet', label: 'Evet, çok sık' },
        { value: 'hayir', label: 'Ağırlıklı cam ve porselen' },
      ],
    },
    {
      id: 'kullanim',
      label: 'Kullanım ve hane planınız?',
      options: [
        { value: 'cift', label: '2 kişi, genelde 2 günde 1 çalışır' },
        { value: 'yogun', label: 'Her gün / sık misafir veya çocuk planı' },
      ],
    },
    {
      id: 'butce',
      label: 'Bütçe önceliğiniz?',
      options: [
        { value: 'ekonomik', label: 'Bütçe odaklı (gereksiz lükssüz)' },
        { value: 'dengeli', label: 'Dengeli fiyat-performans' },
        { value: 'ust', label: 'Üst konfor ve sessizlik' },
      ],
    },
  ],
  buzdolabi: [
    {
      id: 'nis',
      label: 'Mutfaktaki buzdolabı boşluğu genişliği ne kadar?',
      options: [
        { value: 'dar', label: '60–72 cm arası (Standart)' },
        { value: 'orta', label: '75–85 cm arası (Geniş)' },
        { value: 'genis', label: '90 cm ve üzeri (Çok geniş)' },
      ],
    },
    {
      id: 'hane',
      label: 'Alışveriş ve dondurucu kullanımınız nasıl?',
      options: [
        { value: 'az', label: '2 kişi, sık küçük alışveriş' },
        { value: 'orta', label: 'Haftalık toplu pazar/market alışverişi' },
        { value: 'yogun', label: 'Bol kışlık / dondurucu stoğu / aile planı' },
      ],
    },
    {
      id: 'iklim',
      label: 'Mutfak yaz aylarında çok ısınıyor mu?',
      options: [
        { value: 'sicak', label: 'Evet, sıcak iklim veya güneş alan mutfak' },
        { value: 'normal', label: 'Ilıman / klimalı ortam' },
      ],
    },
    {
      id: 'koku',
      label: 'Taze yeşillik ömrü ve kokuların karışmaması sizin için ne kadar önemli?',
      options: [
        { value: 'onemli', label: 'Çok önemli, yeşillikler çabuk solmasın' },
        { value: 'standart', label: 'Saklama kapları kullanıyorum, standart yeter' },
      ],
    },
  ],
  'ankastre-set': [
    {
      id: 'mutfak',
      label: 'Mutfağınız açık (Amerikan) mı, kapalı mı?',
      options: [
        { value: 'acik', label: 'Açık mutfak — koku ve ses kritik' },
        { value: 'kapali', label: 'Kapalı mutfak' },
      ],
    },
    {
      id: 'enerji',
      label: 'Ocak için altyapınız ve tercihiniz?',
      options: [
        { value: 'gaz', label: 'Doğalgaz hattım var, klasik tencerelerimle kullanacağım' },
        { value: 'induksiyon', label: 'Hızlı + kolay temizlik istiyorum (elektrik hattını kontrol ettirebilirim)' },
      ],
    },
    {
      id: 'baca',
      label: 'Davlumbaz için dışarı baca çıkışı var mı?',
      options: [
        { value: 'var', label: 'Evet, baca çıkışı var' },
        { value: 'yok', label: 'Hayır, baca yok' },
      ],
    },
    {
      id: 'firin',
      label: 'Fırını ne sıklıkla kullanırsınız?',
      options: [
        { value: 'seyrek', label: 'Haftada 1–2 kez temel yemek/kek' },
        { value: 'sik', label: 'Çok sık: çoklu tepsi börek, ekmek, yağlı et' },
      ],
    },
  ],
  'kurutma-makinesi': [
    {
      id: 'camasir',
      label: 'Çamaşır makinenizin kapasitesi kaç kg?',
      options: [
        { value: '7-8', label: '7–8 kg' },
        { value: '9', label: '9 kg' },
        { value: '10+', label: '10 kg ve üzeri' },
      ],
    },
    {
      id: 'yer',
      label: 'Makineyi nereye koyacaksınız?',
      options: [
        { value: 'kule', label: 'Banyoda çamaşır makinesinin üstüne (Kule)' },
        { value: 'yanyana', label: 'Banyo/çamaşır odasında yan yana' },
        { value: 'balkon', label: 'Kapalı balkon (kışın soğuyabilir)' },
      ],
    },
    {
      id: 'siklik',
      label: 'Haftada ortalama kaç kez çalıştırırsınız?',
      options: [
        { value: 'az', label: '1–2 kez (sadece kışın / havlu-nevresim)' },
        { value: 'orta', label: '3–4 kez (düzenli çift kullanımı)' },
        { value: 'yogun', label: '5+ kez (bebek / alerji / evcil hayvan)' },
      ],
    },
    {
      id: 'gider',
      label: 'Yakında su gideri (çamaşır makinesi gideri/süzgeç) var mı?',
      options: [
        { value: 'var', label: 'Evet, gider bağlantısı yapılabilir' },
        { value: 'yok', label: 'Hayır, su haznesini elle boşaltacağım' },
      ],
    },
  ],
  televizyon: [
    {
      id: 'mesafe',
      label: 'Koltuk ile TV arası yaklaşık kaç metre?',
      options: [
        { value: '2', label: '2,0 – 2,4 metre (Küçük salon)' },
        { value: '2.8', label: '2,5 – 3,1 metre (Standart salon)' },
        { value: '3.6', label: '3,2 metre ve üzeri (Geniş salon)' },
      ],
    },
    {
      id: 'isik',
      label: 'Salonunuz gündüz ne kadar ışık alıyor?',
      options: [
        { value: 'aydinlik', label: 'Çok aydınlık / güneş alıyor, gündüz de TV açık' },
        { value: 'karanlik', label: 'Çoğunlukla akşam loş ışıkta film/dizi izliyoruz' },
      ],
    },
    {
      id: 'oyun',
      label: 'Yeni nesil oyun konsolu (PS5/Xbox) veya yoğun futbol/spor var mı?',
      options: [
        { value: 'evet', label: 'Evet, oyun veya yoğun spor yayını önemli' },
        { value: 'hayir', label: 'Hayır, ağırlıklı dizi, film ve ulusal kanallar' },
      ],
    },
    {
      id: 'butce',
      label: 'Bütçe kademeniz?',
      options: [
        { value: 'ekonomik', label: 'Ekonomik (fiyat-performans)' },
        { value: 'dengeli', label: 'Dengeli (uzun ömürlü orta-üst)' },
        { value: 'ust', label: 'Üst segment (sinema kalitesi)' },
      ],
    },
  ],
};

function computeWizardResult(cat: CategoryId, answers: Record<string, string>) {
  const must: string[] = [];
  const nice: string[] = [];
  const skip: string[] = [];
  let summary = '';

  if (cat === 'bulasik-makinesi') {
    must.push(
      answers.yer === 'dar45'
        ? '45 cm Dar (Slim) gövde · 9–10 kişilik'
        : '60 cm Tam Boy · 13–14 kişilik kapasite'
    );
    must.push(
      answers.yer === 'ankastre60'
        ? 'Tam/Yarı ankastre uyumu (+ tam ankastrede yer ışığı)'
        : 'Solo kurulum (tezgah altına girecekse sökülebilir üst kapak)'
    );
    must.push(
      answers.mutfak === 'acik'
        ? 'Fırçasız İnverter motor · ≤42–44 dB sessiz çalışma'
        : 'İnverter motor · ≤46 dB ses seviyesi'
    );
    must.push('Paslanmaz çelik iç kazan tabanı + çift cidarlı Aquastop emniyeti');
    must.push(answers.kullanim === 'cift' ? '6–8 program (Yarım Yük + Eco + 1 Saatlik)' : '6–8 program (Otomatik + Yoğun 70°C + Hijyen)');

    if (answers.plastik === 'evet') {
      must.push(answers.butce === 'ust' ? 'Otomatik kapı açma veya Zeolit kurutma' : 'Otomatik kapı açmalı kurutma (+ tezgah buhar bandı)');
    } else {
      nice.push('Otomatik kapı açma özelliği');
    }
    nice.push('Üçüncü çatal-bıçak çekmecesi + 3 kademeli üst sepet ayarı');
    nice.push(answers.butce === 'ust' ? 'A veya B yeni enerji sınıfı' : 'C veya D yeni enerji sınıfı (fiyat-performans)');

    skip.push('11–14 program sayısı (çoğu kullanılmaz)');
    skip.push('Wi-Fi / uzaktan başlatma uygulaması');
    if (answers.butce === 'ekonomik') skip.push('Zeolit kurutma ve projeksiyon yer saati');

    summary =
      'Senin profilin için en doğru bulaşık makinesi; program sayısına değil sessiz inverter motora, sepet esnekliğine ve etkili kurutmaya odaklanan 6–8 programlı bir modeldir.';
  } else if (cat === 'buzdolabi') {
    must.push('Full No Frost + İnverter kompresör');
    must.push(answers.iklim === 'sicak' ? 'SN–T iklim sınıfı (+43°C yaz dayanımı şart)' : 'SN–T veya ST iklim sınıfı');
    if (answers.nis === 'dar') {
      must.push('60–70 cm genişlik · 450–520 L NET hacim (Alttan donduruculu Kombi)');
    } else if (answers.nis === 'orta') {
      must.push('75–84 cm genişlik · 520–600 L NET hacim (XL Kombi)');
    } else {
      must.push('84–91 cm genişlik · 580–650 L NET hacim (French Door veya XL Kombi)');
    }
    if (answers.koku === 'onemli') {
      must.push('Dual Cooling (Çift bağımsız soğutma) + nem kontrollü sebzelik');
    } else {
      nice.push('Dual Cooling (bütçe elverirse)');
    }
    nice.push('0°C kahvaltılık / et bölmesi ve ≤38 dB ses seviyesi');
    nice.push(answers.hane === 'yogun' ? 'Yüksek dondurma kapasitesi (≥10 kg/24s) ve C/D enerji sınıfı' : 'C–D yeni enerji sınıfı + kapı yönü değişebilirliği');
    skip.push('Kapı üstü su/buz pınarı (hacim çalar, bakım ister)');
    skip.push('Kapı üstü dokunmatik tablet ekran ve Wi-Fi');
    skip.push('60 cm 260 L dar tam ankastre dolap (hacim yetersiz kalabilir)');
    summary =
      '24 saat fişte kalacak buzdolabında önceliğin; brüt değil NET litre, SN–T iklim sınıfı, inverter kompresör ve nişine tam uyan ergonomik kombi/French Door yerleşimi olmalıdır.';
  } else if (cat === 'ankastre-set') {
    must.push(
      answers.enerji === 'induksiyon'
        ? '60 cm İndüksiyon ocak (Booster + Güç Yönetimli; elektrik hattı 25–32A kontrolü şart)'
        : '60/65 cm Gaz emniyet ventilli, döküm ızgaralı gazlı ocak'
    );
    must.push(
      answers.firin === 'sik'
        ? '70+ L Gerçek 3D Turbo + Buhar destekli + Katalitik/Pirolitik temizlikli fırın'
        : '65–72 L Gerçek Turbo + Statik + Buharlı temizlik ve sökülebilir 3 camlı fırın'
    );
    must.push(
      answers.mutfak === 'acik'
        ? '650–800 m³/h emişli, düşük dB (BLDC motorlu) davlumbaz'
        : '450–600 m³/h emişli, yıkanabilir alüminyum filtreli davlumbaz'
    );
    must.push(
      answers.baca === 'var'
        ? 'Bacalı (kanallı, mümkünse 120–150 mm pürüzsüz boru) kurulum'
        : 'Aktif karbon filtreli (bacasız) kurulum + yedek filtre bütçesi'
    );
    nice.push('Fırında en az 1 kademeli teleskopik ray ve yumuşak kapanan kapak');
    nice.push('Gazlı ocakta 65 cm genişlik (standart 56×49 kesime uyan)');
    skip.push('Vitroseramik rezistanslı cam ocak');
    skip.push('Fırında Wi-Fi ve 50+ otomatik tarif menüsü');
    skip.push('Pahalı "AirFry fırın" pazarlama farkı');
    summary =
      'Ankastre sette önce dolap/mermer ölçülerini montaj föyüyle eşleştir; açık mutfakta davlumbazın emiş gücünden, fırında ise gerçek turbo ve sökülebilir camdan asla kısma.';
  } else if (cat === 'kurutma-makinesi') {
    must.push('Isı Pompalı (Heat Pump) teknoloji — Temmuz 2025 sonrası A–G etiketi');
    must.push(
      answers.camasir === '7-8'
        ? '8–9 kg kapasite (nevresim rahatlığı için 9 kg avantajlı)'
        : answers.camasir === '9'
          ? 'En az 9 kg kapasite (çamaşır makinesine tam uyum)'
          : '10 kg kapasite (büyük yükleri tek seferde kurutma)'
    );
    must.push('Nem sensörlü (Dolap/Ütü kuruluğu) + çift katmanlı tüy filtresi');
    if (answers.yer === 'kule') {
      must.push('Yetkili servis onaylı kule montaj (stacking) aparatı + A/B yoğuşma verimi');
    } else if (answers.yer === 'balkon') {
      must.push('Ortam sıcaklığı uyarısı: Balkon kışın +5°C altına düşüyorsa ısı pompalı cihazı banyoya/iç mekana taşıyın');
    }
    if (answers.gider === 'var') {
      must.push('Direkt gider (drenaj) hortumu bağlantısı');
    } else {
      nice.push('Üstte kolay çıkarılan geniş su tankı');
    }
    nice.push(answers.siklik === 'yogun' ? 'Yeni A–C enerji sınıfı + kendinden temizlemeli kondenser' : 'Tambur içi LED aydınlatma + kırışıklık önleme');
    skip.push('Eski tip rezistanslı/yoğuşmalı (B sınıfı eski etiket) makineler');
    skip.push('Sürekli sarf maliyeti yaratan koku kapsülleri ve Wi-Fi');
    summary =
      'Kurutma makinesinde ısı pompalı teknoloji, çamaşır makinenle eşit/büyük tambur ve A/B yoğuşma sınıfı 10 yıllık konforun anahtarıdır.';
  } else {
    // TV
    must.push(
      answers.mesafe === '2'
        ? '50" veya 55" 4K UHD ekran'
        : answers.mesafe === '2.8'
          ? '55" veya 65" 4K UHD (2,7 m üstünde 65" belirgin fark yaratır)'
          : '65" veya 75" 4K UHD ekran'
    );
    if (answers.butce === 'ekonomik') {
      must.push('4K LED veya giriş QLED + güvenilir akıllı sistem (Google TV / Tizen / webOS)');
    } else if (answers.isik === 'aydinlik') {
      must.push('Mini LED veya yüksek parlaklıklı, yansıma önleyici QLED panel');
    } else {
      must.push(answers.butce === 'ust' ? 'OLED / QD-OLED panel (mutlak siyah)' : 'Yüksek bölgeli Mini LED veya giriş OLED');
    }
    if (answers.oyun === 'evet') {
      must.push('Gerçek (Native) 100/120 Hz panel + en az 2× tam bant HDMI 2.1 + VRR + ALLM');
    } else {
      nice.push('Gerçek 60 Hz panel bütçeyi korur (maç izliyorsanız 120 Hz artıdır)');
    }
    must.push('Dahili DVB-S2 uydu alıcı (tercihen TKGS) + Soundbar için eARC portu');
    nice.push('Orta tek ayak (dar sehpa için) veya VESA duvar montajı');
    skip.push('8K çözünürlük (içerik yok, yüksek maliyet)');
    skip.push('"1200 Hz / PQI" gibi yazılım efekt hızı puanları');
    summary =
      'Salon ışığına ve mesafene göre doğru panel + doğru inç seçimi, TV’de pişman olmamanın %80’idir; mağazada mutlaka Sinema/Filmmaker modunda kıyaslama yap.';
  }

  return { must, nice, skip, summary };
}

export const ToolsPage: React.FC<ToolsPageProps> = ({ initialTool, onNavigate }) => {
  const validTool = (t?: string): ToolKey =>
    TOOL_TABS.some((tab) => tab.id === t) ? (t as ToolKey) : 'sihirbaz';

  const [activeTool, setActiveTool] = useState<ToolKey>(() => validTool(initialTool));

  useEffect(() => {
    if (initialTool) {
      setActiveTool(validTool(initialTool));
    }
  }, [initialTool]);

  const handleSelectTool = (tool: ToolKey) => {
    setActiveTool(tool);
    onNavigate(`#araclar/${tool}`);
  };

  /* --- Wizard state --- */
  const [wizCat, setWizCat] = useState<CategoryId>('bulasik-makinesi');
  const [wizAnswers, setWizAnswers] = useState<Record<string, string>>({});

  const currentQuestions = WIZARD_QUESTIONS[wizCat];
  const resolvedAnswers = useMemo(() => {
    const map: Record<string, string> = {};
    for (const q of currentQuestions) {
      map[q.id] = wizAnswers[`${wizCat}:${q.id}`] ?? q.options[0].value;
    }
    return map;
  }, [wizCat, wizAnswers, currentQuestions]);

  const wizResult = useMemo(
    () => computeWizardResult(wizCat, resolvedAnswers),
    [wizCat, resolvedAnswers]
  );

  /* --- TV Distance Calculator state --- */
  const [tvDist, setTvDist] = useState<number>(2.8);
  const [tvMode, setTvMode] = useState<'karma' | 'sinema'>('karma');

  const tvCalc = useMemo(() => {
    const standardSizes = [
      { inch: 43, w: 96, h: 54 },
      { inch: 50, w: 111, h: 63 },
      { inch: 55, w: 123, h: 69 },
      { inch: 65, w: 145, h: 82 },
      { inch: 75, w: 167, h: 95 },
      { inch: 85, w: 189, h: 107 },
    ];
    // 4K recommended diagonal: balanced ~ dist(cm) / 4.5, cinema ~ dist(cm) / 3.8 (30-40 deg FOV)
    const distCm = tvDist * 100;
    const targetInch = tvMode === 'sinema' ? distCm / 3.9 : distCm / 4.55;
    let best = standardSizes[0];
    let minDiff = Infinity;
    for (const s of standardSizes) {
      const diff = Math.abs(s.inch - targetInch);
      if (diff < minDiff) {
        minDiff = diff;
        best = s;
      }
    }
    const idx = standardSizes.findIndex((s) => s.inch === best.inch);
    const altLow = standardSizes[Math.max(0, idx - 1)];
    const altHigh = standardSizes[Math.min(standardSizes.length - 1, idx + 1)];
    const areaSqM = (best.w * best.h) / 10000;
    const area55 = (123 * 69) / 10000;
    const pctVs55 = Math.round(((areaSqM - area55) / area55) * 100);
    return { best, altLow, altHigh, areaSqM, pctVs55, targetInch: Math.round(targetInch) };
  }, [tvDist, tvMode]);

  /* --- Side-by-side Comparator state --- */
  const [compCat, setCompCat] = useState<CategoryId>('bulasik-makinesi');
  const [compId, setCompId] = useState<string>(categoryMap['bulasik-makinesi'].comparisons[0].id);

  const compCategoryData = categoryMap[compCat];
  const activeComparison =
    compCategoryData.comparisons.find((c) => c.id === compId) ?? compCategoryData.comparisons[0];

  /* --- Heat Pump Payback Calculator state --- */
  const [kwhPrice, setKwhPrice] = useState<number>(3.24);
  const [weeklyCycles, setWeeklyCycles] = useState<number>(3.5);
  const [priceDiff, setPriceDiff] = useState<number>(4500);
  const [hpKwh, setHpKwh] = useState<number>(1.8);
  const [condKwh, setCondKwh] = useState<number>(4.2);

  const hpCalc = useMemo(() => {
    const annualCycles = weeklyCycles * 52;
    const savedKwhPerCycle = Math.max(0.1, condKwh - hpKwh);
    const annualSavedKwh = Math.round(annualCycles * savedKwhPerCycle);
    const annualSavedTl = Math.round(annualSavedKwh * kwhPrice);
    const paybackYears = annualSavedTl > 0 ? priceDiff / annualSavedTl : 0;
    const tenYearNet = annualSavedTl * 10 - priceDiff;
    return { annualCycles: Math.round(annualCycles), annualSavedKwh, annualSavedTl, paybackYears, tenYearNet };
  }, [kwhPrice, weeklyCycles, priceDiff, hpKwh, condKwh]);

  /* --- Built-in Niche Measurement Checker state --- */
  const [ovenW, setOvenW] = useState<number>(56);
  const [ovenH, setOvenH] = useState<number>(59.5);
  const [ovenD, setOvenD] = useState<number>(56);
  const [hobCutW, setHobCutW] = useState<number>(56);
  const [hobCutD, setHobCutD] = useState<number>(49);
  const [hobType, setHobType] = useState<'gazli' | 'induksiyon'>('gazli');
  const [hobWidth, setHobWidth] = useState<number>(60);
  const [hoodWidth, setHoodWidth] = useState<number>(60);
  const [hoodClearance, setHoodClearance] = useState<number>(65);

  const nicheAudit = useMemo(() => {
    const checks: Array<{ label: string; status: 'ok' | 'warn' | 'fail'; message: string }> = [];

    if (ovenW >= 56 && ovenW <= 56.8) {
      checks.push({
        label: 'Fırın Niş Genişliği',
        status: 'ok',
        message: `${ovenW} cm standart 60’lık ankastre fırın boşluğuna (56–56,8 cm) tam uyuyor.`,
      });
    } else if (ovenW >= 55.5 && ovenW <= 57.5) {
      checks.push({
        label: 'Fırın Niş Genişliği',
        status: 'warn',
        message: `${ovenW} cm sınırda. Standart 56–56,8 cm’dir; seçtiğiniz modelin montaj föyünü kontrol edin.`,
      });
    } else {
      checks.push({
        label: 'Fırın Niş Genişliği',
        status: 'fail',
        message: `${ovenW} cm standart 60’lık fırın için uygun değil (56–56,8 cm gerekir). Dolap tadilatı gerekir.`,
      });
    }

    if (ovenH >= 58.5 && ovenH <= 60.5) {
      checks.push({
        label: 'Fırın Niş Yüksekliği',
        status: 'ok',
        message: `${ovenH} cm standart 60 cm fırın yüksekliği (59–60 cm) ile uyumlu.`,
      });
    } else if (ovenH >= 44.5 && ovenH <= 46) {
      checks.push({
        label: 'Fırın Niş Yüksekliği',
        status: 'warn',
        message: `${ovenH} cm standart değil, 45 cm kompakt fırın/mikrodalga nişi ölçüsüdür.`,
      });
    } else {
      checks.push({
        label: 'Fırın Niş Yüksekliği',
        status: 'fail',
        message: `${ovenH} cm standart 59–60 cm fırın boşluğuna uymuyor; kapak üst/alt boşluk bırakabilir veya sığmaz.`,
      });
    }

    if (ovenD >= 55) {
      checks.push({
        label: 'Fırın Niş Derinliği',
        status: 'ok',
        message: `${ovenD} cm (en az 55 cm) derinlik ve arka havalandırma için güvenli.`,
      });
    } else {
      checks.push({
        label: 'Fırın Niş Derinliği',
        status: 'fail',
        message: `${ovenD} cm yetersiz! Standart ankastre fırın için en az 55 cm derinlik ve arka kablo/hava boşluğu gerekir.`,
      });
    }

    if (hobWidth === 60) {
      if (hobCutW >= 55.5 && hobCutW <= 56.5 && hobCutD >= 48.5 && hobCutD <= 49.5) {
        checks.push({
          label: 'Ocak Tezgah Kesimi',
          status: 'ok',
          message: `${hobCutW}×${hobCutD} cm standart 60 cm (ve birçok 65 cm) ankastre ocak kesimine (56×49 cm) tam uyumlu.`,
        });
      } else if (hobCutW >= 58) {
        checks.push({
          label: 'Ocak Tezgah Kesimi',
          status: 'fail',
          message: `${hobCutW} cm kesim 60 cm ocak için ÇOK GENİŞ! Ocak camının kenarları mermerde tutunamaz.`,
        });
      } else {
        checks.push({
          label: 'Ocak Tezgah Kesimi',
          status: 'warn',
          message: `${hobCutW}×${hobCutD} cm standart 56×49 cm’den farklı. Modelin teknik kesim çizimini mağazada doğrulayın.`,
        });
      }
    } else {
      checks.push({
        label: 'Ocak Tezgah Kesimi (75/90 cm)',
        status: 'warn',
        message: `${hobWidth} cm ocakların kesim ölçüleri markaya göre ciddi değişir. Mermeri kesinlikle ürünün resmi montaj föyü geldikten sonra kestirin.`,
      });
    }

    const minClear = hobType === 'gazli' ? 65 : 50;
    if (hoodClearance >= minClear) {
      checks.push({
        label: 'Ocak–Davlumbaz Mesafesi',
        status: 'ok',
        message: `${hoodClearance} cm mesafe ${hobType === 'gazli' ? 'gazlı ocak (min. 65 cm)' : 'indüksiyon ocak (min. 50–60 cm)'} güvenlik standardına uygun.`,
      });
    } else {
      checks.push({
        label: 'Ocak–Davlumbaz Mesafesi',
        status: 'fail',
        message: `${hoodClearance} cm tehlikeli derecede yakın! ${hobType === 'gazli' ? 'Gazlı ocakta en az 65 cm' : 'İndüksiyon ocakta en az 50 cm'} mesafe bırakılmalıdır.`,
      });
    }

    if (hoodWidth >= hobWidth) {
      checks.push({
        label: 'Davlumbaz Genişlik Uyumu',
        status: 'ok',
        message: `${hoodWidth} cm davlumbaz, ${hobWidth} cm ocaktan çıkan buharı tam kapsar.`,
      });
    } else {
      checks.push({
        label: 'Davlumbaz Genişlik Uyumu',
        status: 'fail',
        message: `${hoodWidth} cm davlumbaz ${hobWidth} cm ocaktan daha dar! Kenar gözlerin buharı üst dolaplara zarar verir.`,
      });
    }

    return checks;
  }, [ovenW, ovenH, ovenD, hobCutW, hobCutD, hobType, hobWidth, hoodWidth, hoodClearance]);

  /* --- Çeyiz Budget Planner state --- */
  const DEFAULT_BUDGET = {
    buzdolabi: 42000,
    bulasik: 24000,
    ankastre: 38000,
    kurutma: 28000,
    televizyon: 45000,
    camasir: 28000,
    diger: 25000,
  };

  const BUDGET_ITEMS: Array<{ key: keyof typeof DEFAULT_BUDGET; label: string; color: string }> = [
    { key: 'buzdolabi', label: 'Buzdolabı', color: 'bg-sky-600' },
    { key: 'bulasik', label: 'Bulaşık Makinesi', color: 'bg-teal-600' },
    { key: 'ankastre', label: 'Ankastre 3’lü Set', color: 'bg-amber-600' },
    { key: 'kurutma', label: 'Kurutma Makinesi', color: 'bg-indigo-600' },
    { key: 'televizyon', label: 'Televizyon (+ Soundbar)', color: 'bg-rose-600' },
    { key: 'camasir', label: 'Çamaşır Makinesi (Opsiyonel)', color: 'bg-blue-600' },
    { key: 'diger', label: 'Süpürge & Küçük Ev Aletleri', color: 'bg-slate-500' },
  ];

  const [budget, setBudget] = useState<typeof DEFAULT_BUDGET>(() => {
    try {
      const saved = localStorage.getItem('ceyizpusula-budget-v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_BUDGET, ...parsed };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_BUDGET;
  });

  useEffect(() => {
    try {
      localStorage.setItem('ceyizpusula-budget-v1', JSON.stringify(budget));
    } catch {
      // Ignore storage errors
    }
  }, [budget]);

  const totalBudget = useMemo(
    () => Object.values(budget).reduce((acc, v) => acc + (Number.isFinite(v) ? Math.max(0, v) : 0), 0),
    [budget]
  );

  const fmtTl = (n: number) =>
    new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' ₺';

  return (
    <div className="space-y-8">
      {/* Eyebrow & H1 */}
      <header className="space-y-3">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Çeyiz Rehberi · İnteraktif Araçlar · Aralık 2026
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Çeyiz Karar ve Hesaplama Araçları
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Mağazaya gitmeden önce oturma mesafesi, ankastre niş ölçüsü, ısı pompası geri ödeme süresi ve çeyiz bütçe dağılımını tamamen tarayıcı içinde hesaplayın. Hiçbir veri sunucuya gönderilmez.
        </p>
      </header>

      {/* Tool Selector Tabs */}
      <div
        role="tablist"
        aria-label="İnteraktif araçlar"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
      >
        {TOOL_TABS.map((tab) => {
          const active = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTool(tab.id)}
              className={`flex flex-col items-start gap-1.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white dark:bg-[#121A26] text-slate-700 dark:text-slate-200 border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm">
                {tab.icon}
                <span className="leading-tight">{tab.label}</span>
              </div>
              <span className={`text-[11px] leading-snug ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {tab.shortDesc}
              </span>
            </button>
          );
        })}
      </div>

      {/* TOOL 1: WIZARD */}
      {activeTool === 'sihirbaz' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                1. Bana Hangisi Uygun? Sihirbazı
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Kategorini seç, 4–5 kısa soruyu yanıtla; marka/model baskısı olmadan araman gereken teknik özellik listesini al.
              </p>
            </div>
          </div>

          {/* Category segmented control */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setWizCat(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  wizCat === cat.id
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              {currentQuestions.map((q, idx) => {
                const currentVal = resolvedAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2">
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {idx + 1}. {q.label}
                    </div>
                    <div className="space-y-1.5">
                      {q.options.map((opt) => {
                        const selected = currentVal === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() =>
                              setWizAnswers((prev) => ({
                                ...prev,
                                [`${wizCat}:${q.id}`]: opt.value,
                              }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                              selected
                                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                                : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 p-5 space-y-5 sticky top-24">
                <div>
                  <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Kişisel Özellik Reçeten ({categoryMap[wizCat].shortTitle})
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                    {wizResult.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    ŞART — Mağazada mutlaka ara
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {wizResult.must.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {wizResult.nice.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      OLSA İYİ — Bütçe kalırsa değerlendir
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {wizResult.nice.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    VAZGEÇİLEBİLİR — Fazla para vermeye gerek yok
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {wizResult.skip.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-slate-400 font-bold">×</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                  <a
                    href={`#${wizCat}`}
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    {categoryMap[wizCat].shortTitle} tam rehberine git →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TOOL 2: TV DISTANCE CALCULATOR */}
      {activeTool === 'tv-mesafe' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              2. TV Oturma Mesafesi ve Ekran Boyutu Hesaplayıcı
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Koltukta göz hizanızdan televizyonun duracağı duvara/üniteye kadar olan mesafeyi girin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <label htmlFor="tv-dist-range" className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Oturma Mesafesi
                  </label>
                  <span className="text-2xl font-extrabold font-mono tabular-nums text-blue-700 dark:text-blue-400">
                    {tvDist.toFixed(1).replace('.', ',')} m
                  </span>
                </div>
                <input
                  id="tv-dist-range"
                  type="range"
                  min="1.5"
                  max="5.0"
                  step="0.1"
                  value={tvDist}
                  onChange={(e) => setTvDist(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 mt-1">
                  <span>1,5 m</span>
                  <span>2,5 m</span>
                  <span>3,5 m</span>
                  <span>5,0 m</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block">
                  İzleme Tarzı (4K İçerik)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTvMode('karma')}
                    className={`p-3 rounded-xl border text-left text-xs sm:text-sm cursor-pointer ${
                      tvMode === 'karma'
                        ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>Karma Günlük İzleme</div>
                    <div className="text-[11px] font-normal opacity-75 mt-0.5">Ulusal TV, YouTube, dizi (~30° açı)</div>
                  </button>
                  <button
                    onClick={() => setTvMode('sinema')}
                    className={`p-3 rounded-xl border text-left text-xs sm:text-sm cursor-pointer ${
                      tvMode === 'sinema'
                        ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>Sinema & Oyun Odaklı</div>
                    <div className="text-[11px] font-normal opacity-75 mt-0.5">4K film ve konsol (~36–40° açı)</div>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 p-5 space-y-4">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Önerilen Ekran Boyutu
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-4xl font-extrabold font-mono tabular-nums text-rose-700 dark:text-rose-400">
                  {tvCalc.best.inch} inç
                </span>
                <span className="text-sm font-mono text-slate-600 dark:text-slate-300">
                  ({Math.round(tvCalc.best.inch * 2.54)} cm köşegen)
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Alternatif aralık: <strong>{tvCalc.altLow.inch}"</strong> (daha kompakt) –{' '}
                <strong>{tvCalc.altHigh.inch}"</strong> (daha sürükleyici). Hesaplanan ideal hedef: ~{tvCalc.targetInch}".
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Yaklaşık Dış Ölçü</div>
                  <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                    {tvCalc.best.w}×{tvCalc.best.h} cm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Min. Sehpa Genişliği</div>
                  <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                    {tvCalc.best.w + 20} cm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">55" Göre Ekran Alanı</div>
                  <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                    {tvCalc.pctVs55 > 0 ? `+%${tvCalc.pctVs55}` : tvCalc.pctVs55 === 0 ? 'Referans' : `%${tvCalc.pctVs55}`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TOOL 3: SIDE BY SIDE COMPARATOR */}
      {activeTool === 'karsilastir' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              3. Yan Yana Teknoloji Karşılaştırma Aracı
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Kategori ve kıyaslamak istediğiniz iki seçeneği seçin, pratik farkları tek tabloda inceleyin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="comp-cat" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Ürün Kategorisi
              </label>
              <select
                id="comp-cat"
                value={compCat}
                onChange={(e) => {
                  const nextCat = e.target.value as CategoryId;
                  setCompCat(nextCat);
                  setCompId(categoryMap[nextCat].comparisons[0].id);
                }}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle} ({c.comparisons.length} karşılaştırma)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="comp-matchup" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Karşılaştırma Konusu
              </label>
              <select
                id="comp-matchup"
                value={activeComparison.id}
                onChange={(e) => setCompId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {compCategoryData.comparisons.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="table-scroll overflow-x-auto">
              <table className="w-full min-w-[620px] text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <th className="py-3 px-4 w-1/5">Kriter</th>
                    <th className="py-3 px-4 w-[27%]">{activeComparison.optionALabel}</th>
                    <th className="py-3 px-4 w-[27%]">{activeComparison.optionBLabel}</th>
                    <th className="py-3 px-4 w-[26%]">Fark / Özet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {activeComparison.rows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {row.criterion}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.optionA}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.optionB}</td>
                      <td className="py-3 px-4 font-medium text-blue-700 dark:text-blue-400">{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200">
              {activeComparison.conclusion}
            </div>
          </div>
        </section>
      )}

      {/* TOOL 4: HEAT PUMP PAYBACK CALCULATOR */}
      {activeTool === 'isi-pompasi' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              4. Isı Pompalı Kurutma Makinesi Geri Ödeme Hesaplayıcı
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              2026 EPDK konut elektrik tarifesine göre ısı pompalı modelin eski tip yoğuşmalı (rezistanslı) modele kıyasla yıllık tasarrufunu hesaplayın.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setKwhPrice(3.24)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                    Math.abs(kwhPrice - 3.24) < 0.05
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  2026 1. Kademe (~3,24 ₺/kWh)
                </button>
                <button
                  onClick={() => setKwhPrice(4.86)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                    Math.abs(kwhPrice - 4.86) < 0.05
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  2026 2. Kademe (~4,86 ₺/kWh)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kwh-price" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Elektrik Birim Fiyatı (₺/kWh)
                  </label>
                  <input
                    id="kwh-price"
                    type="number"
                    step="0.1"
                    min="0.5"
                    value={kwhPrice}
                    onChange={(e) => setKwhPrice(Math.max(0.1, parseFloat(e.target.value) || 0))}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="price-diff" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Satın Alma Fiyat Farkı (₺)
                  </label>
                  <input
                    id="price-diff"
                    type="number"
                    step="500"
                    min="0"
                    value={priceDiff}
                    onChange={(e) => setPriceDiff(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  <label htmlFor="weekly-cycles">Haftalık Kurutma Sayısı</label>
                  <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400">
                    {weeklyCycles} kez / hafta (~{hpCalc.annualCycles} döngü/yıl)
                  </span>
                </div>
                <input
                  id="weekly-cycles"
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={weeklyCycles}
                  onChange={(e) => setWeeklyCycles(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hp-kwh" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Isı Pompalı (kWh/döngü)
                  </label>
                  <input
                    id="hp-kwh"
                    type="number"
                    step="0.1"
                    min="0.8"
                    max="3.5"
                    value={hpKwh}
                    onChange={(e) => setHpKwh(parseFloat(e.target.value) || 1.8)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="cond-kwh" className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Yoğuşmalı (kWh/döngü)
                  </label>
                  <input
                    id="cond-kwh"
                    type="number"
                    step="0.1"
                    min="2"
                    max="6"
                    value={condKwh}
                    onChange={(e) => setCondKwh(parseFloat(e.target.value) || 4.2)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#121A26] border border-slate-200/80 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Yıllık Elektrik Tasarrufu</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                    {hpCalc.annualSavedKwh} kWh
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#121A26] border border-slate-200/80 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Yıllık Fatura Kazancı</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                    {fmtTl(hpCalc.annualSavedTl)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#121A26] border border-slate-200/80 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Fiyat Farkı Geri Ödeme</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-blue-700 dark:text-blue-400 mt-1">
                    {hpCalc.paybackYears.toFixed(1).replace('.', ',')} yıl
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#121A26] border border-slate-200/80 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">10 Yılda Net Kazanç</div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                    {fmtTl(hpCalc.tenYearNet)}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Not: 2027’de 3.000 kWh’e inen yıllık destekli elektrik (SKTT) sınırını aşmamak için yıllık{' '}
                <strong>{hpCalc.annualSavedKwh} kWh</strong> tasarruf etmek, tüm ev faturanızın daha düşük tarifede kalmasına da yardımcı olur.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* TOOL 5: BUILT-IN MEASUREMENT CHECKER */}
      {activeTool === 'ankastre-olcu' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              5. Ankastre Ölçü ve Güvenlik Mesafesi Kontrol Aracı
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Mutfağınızdaki mevcut dolap boşluğunu, mermer kesimini ve davlumbaz mesafesini santimetre cinsinden girerek Türkiye standartlarına uyumunu anında kontrol edin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Fırın Dolap Nişi (cm)</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="oven-w" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Genişlik</label>
                    <input
                      id="oven-w"
                      type="number"
                      step="0.5"
                      value={ovenW}
                      onChange={(e) => setOvenW(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="oven-h" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Yükseklik</label>
                    <input
                      id="oven-h"
                      type="number"
                      step="0.5"
                      value={ovenH}
                      onChange={(e) => setOvenH(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="oven-d" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Derinlik</label>
                    <input
                      id="oven-d"
                      type="number"
                      step="0.5"
                      value={ovenD}
                      onChange={(e) => setOvenD(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Ocak ve Tezgah Kesimi (cm)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label htmlFor="hob-type" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Ocak Tipi</label>
                    <select
                      id="hob-type"
                      value={hobType}
                      onChange={(e) => setHobType(e.target.value as 'gazli' | 'induksiyon')}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-sm"
                    >
                      <option value="gazli">Gazlı</option>
                      <option value="induksiyon">İndüksiyon</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hob-size" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Ocak Boyu</label>
                    <select
                      id="hob-size"
                      value={hobWidth}
                      onChange={(e) => setHobWidth(parseInt(e.target.value, 10))}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-sm font-mono"
                    >
                      <option value={60}>60 cm</option>
                      <option value={75}>75 cm</option>
                      <option value={90}>90 cm</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hob-cw" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Kesim Gen.</label>
                    <input
                      id="hob-cw"
                      type="number"
                      step="0.5"
                      value={hobCutW}
                      onChange={(e) => setHobCutW(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="hob-cd" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Kesim Der.</label>
                    <input
                      id="hob-cd"
                      type="number"
                      step="0.5"
                      value={hobCutD}
                      onChange={(e) => setHobCutD(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Davlumbaz Ölçü ve Mesafesi (cm)</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="hood-w" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Davlumbaz Genişliği</label>
                    <select
                      id="hood-w"
                      value={hoodWidth}
                      onChange={(e) => setHoodWidth(parseInt(e.target.value, 10))}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono"
                    >
                      <option value={60}>60 cm</option>
                      <option value={90}>90 cm</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="hood-c" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Ocak–Davlumbaz Aralığı (cm)</label>
                    <input
                      id="hood-c"
                      type="number"
                      step="1"
                      value={hoodClearance}
                      onChange={(e) => setHoodClearance(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Uyumluluk Raporu
              </div>
              {nicheAudit.map((item) => (
                <div
                  key={item.label}
                  className={`p-3.5 rounded-xl border flex items-start gap-3 text-sm ${
                    item.status === 'ok'
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900 text-emerald-950 dark:text-emerald-200'
                      : item.status === 'warn'
                        ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900 text-amber-950 dark:text-amber-200'
                        : 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900 text-rose-950 dark:text-rose-200'
                  }`}
                >
                  {item.status === 'ok' && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />}
                  {item.status === 'warn' && <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />}
                  {item.status === 'fail' && <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />}
                  <div>
                    <div className="font-semibold">{item.label}</div>
                    <p className="text-xs opacity-90 mt-0.5 leading-relaxed">{item.message}</p>
                  </div>
                </div>
              ))}
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                Önemli: Üreticilerin milimetrik toleransları farklılaşabilir; tezgah kestirmeden önce seçilen modelin montaj föyünü doğrulayın.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* TOOL 6: BUDGET PLANNER */}
      {activeTool === 'butce' && (
        <section className="bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                6. Çeyiz Bütçe Planlayıcı
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Kendi mağaza araştırmanıza göre tahmini tutarları girin; toplam bütçe ve kategori yüzdeleri yalnızca tarayıcınızda saklanır.
              </p>
            </div>
            <button
              onClick={() => setBudget(DEFAULT_BUDGET)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Örnek Dağılıma Sıfırla
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Toplam Planlanan Çeyiz Bütçesi
              </span>
              <span className="text-3xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-slate-50">
                {fmtTl(totalBudget)}
              </span>
            </div>

            <div className="w-full h-4 rounded-lg overflow-hidden flex bg-slate-200 dark:bg-slate-800">
              {BUDGET_ITEMS.map((item) => {
                const val = budget[item.key] || 0;
                const pct = totalBudget > 0 ? (val / totalBudget) * 100 : 0;
                if (pct <= 0) return null;
                return (
                  <div
                    key={item.key}
                    style={{ width: `${pct}%` }}
                    title={`${item.label}: %${pct.toFixed(1)}`}
                    className={`${item.color} h-full transition-all duration-300`}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {BUDGET_ITEMS.map((item) => {
              const val = budget[item.key] || 0;
              const pct = totalBudget > 0 ? ((val / totalBudget) * 100).toFixed(1) : '0.0';
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-xs ${item.color} shrink-0`} />
                      <label htmlFor={`b-${item.key}`} className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {item.label}
                      </label>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5 pl-4">
                      Toplamın %{pct.replace('.', ',')}’i
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      id={`b-${item.key}`}
                      type="number"
                      step="1000"
                      min="0"
                      value={val}
                      onChange={(e) =>
                        setBudget((prev) => ({
                          ...prev,
                          [item.key]: Math.max(0, parseInt(e.target.value, 10) || 0),
                        }))
                      }
                      className="w-28 sm:w-32 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-sm font-mono tabular-nums"
                    />
                    <span className="text-xs font-mono text-slate-500">₺</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Not: Başlangıçtaki tutarlar yalnızca örnek oranlama içindir; güncel mağaza fiyatlarını (Aralık 2026) kendiniz girerek çeyiz planınızı kişiselleştirin.
          </p>
        </section>
      )}

      {/* Quick Link to Checklist & Glossary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="#liste"
          className="p-5 rounded-2xl bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center justify-between gap-4"
        >
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              7. Çeyiz Kontrol Listesi (Yazdırılabilir)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Ölçü, tesisat, mağaza etiketi ve kurulum adımlarını tek tek işaretle.
            </p>
          </div>
          <Calculator className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
        </a>
        <a
          href="#sozluk"
          className="p-5 rounded-2xl bg-white dark:bg-[#121A26] border border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors flex items-center justify-between gap-4"
        >
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              8. A–Z Teknik Terimler Sözlüğü
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              No Frost, Zeolit, Local Dimming, SKTT, VESA ve tüm terimleri anında ara.
            </p>
          </div>
          <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
        </a>
      </div>
    </div>
  );
};
