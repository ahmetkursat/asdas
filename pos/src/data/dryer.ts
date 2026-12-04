import type { CategoryData } from '../types/guide';

export const dryerData: CategoryData = {
  id: 'kurutma-makinesi',
  shortTitle: 'Kurutma Makinesi',
  menuDescription: 'Isı pompalı vs yoğuşmalı, 8-10 kg kapasite, Temmuz 2025 A-G etiketi ve kule montajı',
  accentColor: '#4F46E5',
  accentTailwindText: 'text-indigo-700 dark:text-indigo-400',
  accentTailwindBg: 'bg-indigo-600',
  seoTitle: 'Kurutma Makinesi Rehberi 2026: Isı Pompalı, Yeni A-G Etiketi ve Kapasite | ÇeyizPusula',
  seoDescription:
    'Çeyiz için kurutma makinesi almadan önce ısı pompalı vs yoğuşmalı farkı, Temmuz 2025 yeni A-G enerji etiketi, 8-10 kg kapasite ve çamaşır makinesi eşleştirme rehberi.',
  eyebrow: 'Çeyiz Rehberi · Kurutma Makinesi · Aralık 2026',
  h1: 'Kurutma Makinesi Özellikleri 2026: Isı Pompalı, Yeni A–G Etiketi ve Kapasite Nasıl Seçilir?',
  answerParagraph:
    'Temmuz 2025’te yürürlüğe giren yeni AB/Türkiye enerji etiketi ve çevre kurallarıyla birlikte ısı pompalı (Heat Pump) kurutma makineleri artık tek mantıklı standart hâline geldi. Yeni evli bir çift için 8–9 kg kapasiteli, nem sensörlü, ısı pompalı, çift filtreli ve gider bağlantısı destekleyen bir model; hem çamaşırları düşük ısıda çekmeden kurutur hem de yoğuşmalı (rezistanslı) modellere kıyasla elektrik faturasını yaklaşık yarı yarıya düşürür.',
  stats: [
    {
      label: 'İdeal teknoloji',
      value: 'Isı Pompalı',
      sublabel: '2025–2026 pazar standardı',
    },
    {
      label: 'Çiftler için kapasite',
      value: '8–9 kg',
      sublabel: 'çamaşır makinesine eşit/büyük',
    },
    {
      label: 'Yeni A–G etiketi',
      value: 'Tem 2025',
      sublabel: '100 Eco döngüsü kWh esası',
    },
    {
      label: 'Döngü tüketimi',
      value: '~1,5–2,2',
      sublabel: 'kWh / tam yük (ısı pompalı)',
    },
    {
      label: 'İncelenen özellik',
      value: '0',
      sublabel: 'öncelik ve fiyat etkili analiz',
      isDynamicCount: 'features',
    },
  ],
  features: [
    {
      id: 'km-teknoloji-tipi',
      name: 'Kurutma Teknolojisi: Havalandırmalı, Yoğuşmalı ve Isı Pompalı (Heat Pump)',
      iconKey: 'thermometer',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Isı pompalı artık standart; yoğuşmalı stokları hızla azalıyor',
      deltaLabel: '+ %50’ye kadar daha az elektrik ve düşük ısı',
      deltaType: 'positive',
      whatIsIt:
        'Havalandırmalı (bacalı) tip nemli havayı hortumla dışarı atar, neredeyse tarih oldu. Yoğuşmalı (rezistanslı) tip havayı yüksek ısıyla (70–80°C) ısıtır, nemi suya çevirir ama çok elektrik yakar. Isı pompalı tip ise klima benzeri kapalı devre kompresörle 50–55°C civarında nazikçe kurutur ve ısıyı geri dönüştürür.',
      practicalDifference:
        'Isı pompalı makine hem kıyafetlerin çekme ve yıpranma riskini ciddi biçimde azaltır hem banyoyu hamama çevirmez hem de yıllık elektrik faturasında ciddi tasarruf sağlar.',
      numbersExplained:
        'Tam yüklü 8–9 kg pamuklu döngüsünde eski tip yoğuşmalı makine ~4,0–4,8 kWh elektrik çekerken ısı pompalı bir makine ~1,5–2,2 kWh civarında tüketir. Haftada 3 kullanımda yıllık ~350–400 kWh (2026 tarifesiyle ~1.200–1.900 TL) fark oluşur.',
      whoNeedsIt:
        '2026 yılında kurutma makinesi alan her çift için ısı pompalı teknoloji kesinlikle şarttır.',
      marketingTrap:
        'Bazı ucuz kampanyalarda elde kalan B sınıfı (eski etiket) yoğuşmalı/rezistanslı makineler "çok uygun fiyatlı" diye sunulabilir; ilk ucuzluğu 2–3 yıl içinde elektrik faturasıyla fazlasıyla geri ödersiniz.',
    },
    {
      id: 'km-kapasite-eslestirme',
      name: 'Kapasite (7–11 kg) ve Çamaşır Makinesi ile Doğru Eşleştirme',
      iconKey: 'layers',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: '8 kg ile 9 kg arası fark makul; 10–11 kg üst segmenttir',
      deltaLabel: '+ tek seferde az kırışık kurutma',
      deltaType: 'positive',
      whatIsIt:
        'Tamburun kuru çamaşır ağırlığı cinsinden alabileceği maksimum pamuklu yüktür. Kurutma makinesinin tambur hacmi çamaşırların havada dönerek kuruması için çamaşır makinesinden daha geniş olmalıdır.',
      practicalDifference:
        '9 kg çamaşır makinesinden çıkan dolu bir yıkamayı 7 kg kurutmaya tıkıştırırsanız çamaşırlar birbirine yapışır, süre uzar ve ütülenemeyecek kadar kırışır. Kurutma kapasitesi çamaşır makinesine en az eşit (mümkünse 1 kg büyük) olmalıdır.',
      numbersExplained:
        '2 kişi için 8–9 kg (çift kişilik nevresim seti rahat döner), çocuklu veya 3–4+ kişilik aileler için 9–10 kg idealdir. Yıkama kapasitesi 9 kg ise kurutma en az 9 kg seçilmelidir.',
      whoNeedsIt:
        'Nevresim, havlu ve yorgan/yastık kurutacak her ev için en az 8–9 kg tambur hacmi şarttır.',
      marketingTrap:
        'Etikette yazan 9–10 kg kapasite yalnızca "Pamuklu" programı içindir; Sentetik programında maksimum yük genelde 3,5–4,5 kg, Hassas/Yün programında 1–2 kg’dır.',
    },
    {
      id: 'km-yeni-enerji-etiketi',
      name: 'Temmuz 2025 Yeni A–G Enerji Etiketi, Yoğuşma Verimi ve Ses (dB)',
      iconKey: 'zap',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Yeni etikette A–B sınıfı en verimli ısı pompalılardır',
      deltaLabel: '+ şeffaf 100 döngü tüketimi',
      deltaType: 'positive',
      whatIsIt:
        '1 Temmuz 2025 itibarıyla Avrupa ve Türkiye’de kurutma makineleri de eski A+++/A++/B sisteminden sade A–G ölçeğine geçti. Yeni etikette 100 Eco döngüsündeki kWh tüketimi, yoğuşma verimliliği sınıfı (A–D) ve ses sınıfı (A–D) yer alır.',
      practicalDifference:
        'Yoğuşma verimliliği çok önemlidir: A veya B yoğuşma sınıfı çamaşırdaki nemin %85–90+’ını su tankında toplar, odaya/banyoya çok az nem kaçırır. Düşük yoğuşma sınıfı kapalı küçük banyoda duvarlarda terleme ve küf yapabilir.',
      numbersExplained:
        'Eski A+++ modeller yeni A–G ölçeğinde genellikle B, C veya D sınıfına denk gelir (A sınıfı en ileri verimlilik için ayrılmıştır). Ses seviyesi genelde 62–66 dB aralığındadır; 62–64 dB sessiz sınıf sayılır.',
      whoNeedsIt:
        'Küçük ve penceresiz banyoya makine koyacaklar yoğuşma verimliliği sınıfına (A veya B) ve ses (dB) değerine özellikle dikkat etmelidir.',
      marketingTrap:
        'Mağazada hâlâ eski "A+++" yapışkanlı kutular ile yeni "C/D" etiketli kutular yan yana durabilir; mutlaka iki modelin 100 döngü (veya tek tam yük Eco) kWh rakamlarını doğrudan kıyaslayın.',
    },
    {
      id: 'km-sensor-programlar',
      name: 'Nem Sensörlü Kurutma (Dolap/Ütü Kuruluğu) ve Kumaş Koruyan Programlar',
      iconKey: 'sliders',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: 'Güncel ısı pompalı makinelerin neredeyse tamamında var',
      deltaLabel: '+ kıyafet çekmesini ve fazla yanmayı önler',
      deltaType: 'positive',
      whatIsIt:
        'Tambur içindeki elektrotlar çamaşırın nem oranını sürekli ölçer; çamaşır hedef kuruluğa (Ütü kuruluğu, Dolap kuruluğu, Ekstra kuru) ulaştığında program süresini otomatik kısaltıp makineyi durdurur.',
      practicalDifference:
        'Zaman ayarlı kurutmada çamaşır 40 dakikada kurusa bile makine 2 saat dönmeye devam edip kumaşı yakar ve elektrik harcar. Nem sensörü çamaşırı tam kıvamında bırakır.',
      numbersExplained:
        'Temel kullanışlı programlar: Pamuklu, Sentetik, Karışık (Mix), Havlu/Nevresim, Gömlek (az kırışık), Yün/Hassas (sepetli veya özel hareketli), Hızlı (30–40 dk) ve Koku Giderme/Tazeleme.',
      whoNeedsIt:
        'Kıyafetlerinin ömrünü korumak ve elektrik israfını önlemek isteyen herkes için sensörlü kurutma şarttır.',
      marketingTrap:
        'Yünlü kazak veya çok narin kumaşlar etiketinde "tumble dry" (kurutma makinesine uygun) işareti yoksa "Yün Programı" olsa bile çekebilir; yün sepeti (sabit duran raf) olmayan makinelerde saf yünlüleri atmayın.',
    },
    {
      id: 'km-filtre-kondenser-drenaj',
      name: 'Çift Tüy Filtresi, Kondenser Temizliği ve Direkt Su Gideri (Drenaj)',
      iconKey: 'filter',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Direkt gider hortumu çoğu modelde kutudan çıkar',
      deltaLabel: '+ her seferinde su boşaltma derdi biter',
      deltaType: 'positive',
      whatIsIt:
        'Kurutma sırasında çamaşırdan çıkan hav ve tozlar kapak filtresinde toplanır; ısı eşanjörü (kondenser) de düzenli temizlik ister. Su ise üst haznede birikir veya arka hortumla doğrudan banyo/çamaşır makinesi giderine bağlanır.',
      practicalDifference:
        'Çift katmanlı tüy filtresi evdeki hav tozunu şaşırtıcı biçimde toplar (alerji ve evcil hayvan sahipleri için büyük artıdır). Makineyi direkt gidere bağlatırsanız her kurutma sonrası 4–5 litrelik su haznesini taşıyıp dökme zahmeti tamamen ortadan kalkar.',
      numbersExplained:
        'Kapak içi tüy filtresi HER kurutma sonrası 10 saniyede temizlenmelidir. Alt kondenser filtresi ise kendinden temizlemeli değilse ayda 1 kez süpürge/su ile temizlenir; tıkanırsa kurutma süresi 2 katına çıkar.',
      whoNeedsIt:
        'Kurutma makinesini çamaşır makinesinin üstüne veya yanına koyacak herkes direkt drenaj hortumu bağlatmalıdır.',
      marketingTrap:
        '"Kendinden temizlemeli kondenser" (SelfCleaning) çok rahattır ama kapak tüy filtresini her kullanım sonrası yine sizin temizlemeniz gerekir; filtresiz bakım gerektirmez algısına kapılmayın.',
    },
    {
      id: 'km-yerlesim-kule-ankastre',
      name: 'Kule Montajı (Stacking Kit), Yerleşim (Banyo/Balkon) ve Dolaba Gömme Uyarısı',
      iconKey: 'box',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: 'Ara bağlantı (kule) aparatı genelde ek aksesuardır',
      deltaLabel: '+ dar banyoda yer kazancı ve güvenli çalışma',
      deltaType: 'positive',
      whatIsIt:
        'Kurutma makinesini çamaşır makinesinin üstüne güvenli biçimde sabitleyen ara bağlantı kiti (bazılarında çekmeceli katlama tablası vardır). Ayrıca makinenin çalışacağı odanın sıcaklık ve havalandırma koşullarıdır.',
      practicalDifference:
        'Kurutma makineleri ankastre cihaz DEĞİLDİR ve tamamen kapalı dar bir dolabın içine havalandırmasız gömülmemelidir; çalıştıkça ortama sıcak hava verir. Kışın don yapan açık/soğuk balkonda (+5°C altı) ısı pompalı makineler verimsiz çalışır veya hata verir.',
      numbersExplained:
        'İdeal ortam sıcaklığı +10°C ile +35°C arasıdır. Kule montajı için alttaki çamaşır makinesinin derinliğinin üstteki kurutma makinesini güvenle taşıyacak ölçüde (genelde ≥55–60 cm) olması ve mutlaka yetkili servis aparatı kullanılması gerekir.',
      whoNeedsIt:
        'Küçük banyolu dairelerde kule montajı şarttır; farklı iki marka üst üste konacaksa üniversal/uyumlu kit durumunu önceden mağazada doğrulayın.',
      marketingTrap:
        'Kurutma makinesini dolap içine kapatıp kapağını kapalı çalıştırmak makinenin aşırı ısınmasına, sürenin 4 saate çıkmasına ve garanti dışı arızaya yol açabilir; dolap içi kullanımda çalışma sırasında kapak mutlaka açık bırakılmalıdır.',
    },
    {
      id: 'km-kirisiklik-buhar-wifi',
      name: 'Kırışıklık Önleme, Buharlı Tazeleme, İç Aydınlatma ve Wi-Fi',
      iconKey: 'sparkles',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'Kırışıklık önleme standart; buhar ve Wi-Fi üst serilerde',
      deltaLabel: '+ ütü süresini azaltır',
      deltaType: 'positive',
      whatIsIt:
        'Program bittiğinde çamaşırı hemen alamazsanız tamburu aralıklarla döndürüp kırışmayı önleyen özellik (kırışıklık önleme), tambur içi LED ışık ve sigara/yemek kokusu sinmiş kıyafetleri yıkamadan tazeleyen buhar programıdır.',
      practicalDifference:
        'Tambur içi aydınlatma koyu renkli tek çorapları unutmamak için şaşırtıcı derecede işe yarar. Kırışıklık önleme ise işten geç döndüğünüzde tişört ve nevresimlerin topaklanmasını engeller.',
      numbersExplained:
        'Kurutma makinesi ütüyü %100 bitirmez ama tişört, havlu, çarşaf ve ev kıyafetlerinin ~%70’ini ütüsüz katlayıp dolaba kaldırmanızı sağlar.',
      whoNeedsIt:
        'Kırışıklık önleme ve tambur içi ışık herkese önerilir; buharlı tazeleme sık takım elbise/gömlek giyenler için güzeldir; Wi-Fi ise şart değildir.',
      marketingTrap:
        '"Ütüye son!" sloganı abartılıdır: %100 pamuklu klasik gömlekler yine hafif ütü ister, ama ütü yükünüz belirgin biçimde hafifler.',
    },
  ],
  expertTips: [
    {
      title: 'Çamaşır makinesinde en az 1000–1200 devir sıkma yaptırın',
      body: 'Kurutma makinesinin harcayacağı elektrik, çamaşırın içinden çıkan su miktarıyla doğru orantılıdır. 800 devir yerine 1200 devirde sıkılmış çamaşır kurutmada %20–25 daha kısa sürede ve çok daha az elektrikle kurur.',
    },
    {
      title: 'Kurutmalı çamaşır makinesi (2’si 1 arada) yerine mümkünse ayrı iki makine alın',
      body: 'Kombo makinelerde 9 kg yıkasanız bile kurutma kapasitesi genelde 5–6 kg ile sınırlıdır; tek makinede tüy filtresi olmadığı için zamanla kanallar tıkanır ve yüksek enerji/su harcar. Ayrı kurutma makinesi (yer varsa kule şeklinde) çok daha verimli ve uzun ömürlüdür.',
    },
    {
      title: 'Kurutma makinesinde çıkan damıtılmış suyu ütüde kullanabilirsiniz (süzerek)',
      body: 'Su haznesinde biriken su kireçsiz (yoğuşmuş) sudur; ince bir süzgeç/tülbentten geçirip mikro tüyleri aldıktan sonra buharlı ütüde veya çiçek sulamada değerlendirilebilir.',
    },
  ],
  comparisons: [
    {
      id: 'km-isi-yogusma',
      title: 'Yoğuşmalı (Rezistanslı) vs Isı Pompalı (Heat Pump) Kurutma Makinesi',
      optionALabel: 'Yoğuşmalı (Eski Tip)',
      optionBLabel: 'Isı Pompalı (2026 Standart)',
      rows: [
        {
          criterion: 'Kurutma sıcaklığı ve kumaş güvenliği',
          optionA: '70–80°C yüksek ısı (çekme riski yüksek)',
          optionB: '50–55°C nazik ısı (kıyafet dostu)',
          diff: '+ Isı pompalı kıyafetleri korur',
          diffTone: 'b',
        },
        {
          criterion: 'Döngü başına elektrik tüketimi',
          optionA: '~4,0–4,8 kWh / tam yük',
          optionB: '~1,5–2,2 kWh / tam yük',
          diff: '+ Isı pompalı ~%50–60 daha tasarruflu',
          diffTone: 'b',
        },
        {
          criterion: 'Fiyat farkı kaç yılda çıkar?',
          optionA: 'İlk alışta biraz daha ucuz (kalan stoklarda)',
          optionB: 'Haftada 3–4 kullanımda fark ~2–3,5 yılda elektrikten çıkar',
          diff: '+ Uzun vadede çok daha kârlı',
          diffTone: 'b',
        },
        {
          criterion: 'Ortamı ısıtma ve nem',
          optionA: 'Banyoyu belirgin ısıtır',
          optionB: 'Kapalı devre, çok daha az ısı yayar',
          diff: '+ Küçük banyoda büyük rahatlık',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Temmuz 2025 AB/TR düzenlemeleriyle ısı pompalı makineler zaten standart hâle geldi. Fiyat farkını kısa sürede elektrik faturasından çıkardığı ve kıyafetleri yakmadığı için kesinlikle ısı pompalı seçin.',
    },
    {
      id: 'km-kapasite-kars',
      title: '8 kg vs 9 kg vs 10 kg Kurutma Makinesi',
      optionALabel: '8 kg',
      optionBLabel: '9 kg / 10 kg',
      rows: [
        {
          criterion: 'Önerilen hane büyüklüğü',
          optionA: '1–2 kişilik çiftler',
          optionB: '9 kg: 2–4 kişi (en dengeli) · 10 kg: 4+ kişi / bebekli aile',
          diff: '9 kg çeyiz için en ideal denge',
          diffTone: 'b',
        },
        {
          criterion: 'Çift kişilik nevresim ve ince yorgan',
          optionA: 'Nevresim sığar ama tambur dolar',
          optionB: 'Daha geniş tamburda topaklanmadan rahat kurur',
          diff: '+ 9–10 kg daha az kırıştırır',
          diffTone: 'b',
        },
        {
          criterion: 'Çamaşır makinesi eşleşmesi',
          optionA: '7–8 kg çamaşır makinesiyle uyumlu',
          optionB: '9–10 kg çamaşır makinesinin tüm yükünü tek seferde alır',
          diff: '+ Çamaşır makineniz 9 kg ise 9 kg şart',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Türkiye’de çeyizde alınan çamaşır makinelerinin çoğu 9 kg olduğu için 9 kg ısı pompalı kurutma makinesi en uyumlu ve geleceğe dönük seçimdir.',
    },
    {
      id: 'km-sensor-zaman',
      title: 'Nem Sensörlü Kurutma vs Zaman Ayarlı Kurutma',
      optionALabel: 'Zaman Ayarlı (Sabit Dakika)',
      optionBLabel: 'Nem Sensörlü (Otomatik)',
      rows: [
        {
          criterion: 'Kumaş yıpranması',
          optionA: 'Kuru çamaşırı boşuna ısıtmaya devam edebilir',
          optionB: 'Hedef kuruluğa ulaşınca kendiliğinden durur',
          diff: '+ Sensörlü kumaş ömrünü uzatır',
          diffTone: 'b',
        },
        {
          criterion: 'Elektrik tüketimi',
          optionA: 'Gereksiz uzayan süre = fazla fatura',
          optionB: 'Yalnızca gerektiği kadar çalışır',
          diff: '+ Sensörlü tasarruflu',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Günlük kullanımda her zaman nem sensörlü (Dolap/Ütü kuruluğu) programları kullanın; zaman ayarlı modu yalnızca tek bir kalın yastık veya hafif nemli tek parça için tercih edin.',
    },
    {
      id: 'km-gerekli-mi',
      title: 'Kurutma Makinesi Gerçekten Gerekli mi? (Askıda Kurutma vs Makine)',
      optionALabel: 'Evde / Balkonda Askı',
      optionBLabel: 'Kurutma Makinesi',
      rows: [
        {
          criterion: 'Ev içi nem ve rutubet',
          optionA: 'Kışın ev içinde kurutma 2–3 litre nemi duvarlara verir (küf riski)',
          optionB: 'Nemi tanka/gidere alır, ev kuru ve ferah kalır',
          diff: '+ Apartman ve yağışlı illerde dev fark',
          diffTone: 'b',
        },
        {
          criterion: 'Toz, polen ve hav',
          optionA: 'Çamaşırlardaki toz evde kalır, dışarıda egzoz/polen yapışır',
          optionB: 'Filtre her seferinde avuç dolusu tozu ve evcil hayvan tüyünü toplar',
          diff: '+ Alerji ve bebekli evde çok değerli',
          diffTone: 'b',
        },
        {
          criterion: 'Maliyet ve yer',
          optionA: 'Sıfır satın alma ve elektrik maliyeti',
          optionB: 'Cihaz maliyeti + yılda ~250–350 kWh elektrik + yerleşim alanı',
          diff: 'Geniş güneşli balkonlu yazlık iklimde opsiyonel olabilir',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Balkonsuz veya küçük balkonlu apartman dairesinde, yağışlı/nemli şehirlerde, evcil hayvanlı veya bebek planlı evlerde çeyizin en çok "iyi ki almışız" dedirten cihazıdır. Geniş güneşli balkonu ve sıkışık bütçesi olan çiftler ise sonraya erteleyebilir.',
    },
    {
      id: 'km-ayri-ikisi1',
      title: 'Ayrı Kurutma Makinesi vs Kurutmalı Çamaşır Makinesi (2’si 1 Arada)',
      optionALabel: 'Kurutmalı Çamaşır Makinesi',
      optionBLabel: 'Ayrı Çamaşır + Ayrı Kurutma',
      rows: [
        {
          criterion: 'Kurutma kapasitesi',
          optionA: '9 kg yıkasa bile sadece 5–6 kg kurutur (çamaşırı ikiye bölmek gerekir)',
          optionB: '9 kg yıkamayı tek seferde 9 kg kurutur',
          diff: '+ Ayrı makine iki kat pratik',
          diffTone: 'b',
        },
        {
          criterion: 'Tüy filtresi ve temizlik',
          optionA: 'Özel tüy filtresi yoktur; havlar makine içinde birikebilir',
          optionB: 'Geniş çift katmanlı tüy filtresi her seferinde temizlenir',
          diff: '+ Ayrı makine çok daha sağlıklı',
          diffTone: 'b',
        },
        {
          criterion: 'Enerji ve su tüketimi',
          optionA: 'Çoğu kurutma sırasında soğutma için ekstra su ve yüksek elektrik harcar',
          optionB: 'Isı pompalı ayrı makine su harcamaz ve yarı elektrik yakar',
          diff: '+ Ayrı makine uzun vadede çok ekonomik',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Kule montajı için bile olsa yeriniz varsa kesinlikle ayrı çamaşır + ayrı ısı pompalı kurutma makinesi alın; 2’si 1 arada yalnızca hiçbir fiziksel yerin olmadığı stüdyo daireler içindir.',
    },
  ],
  budgetNote:
    'Kurutma makinelerinde bütçeyi en çok enerji sınıfı (yeni A–G ölçeğinde B/C vs D/E), kendinden temizlemeli kondenser ve buhar programı belirler. Çamaşır + kurutma ikili çeyiz paketlerinde ciddi kampanya indirimleri görülebilmektedir (Aralık 2026).',
  budgetTiers: [
    {
      tier: 'Ekonomik',
      audience: 'Temel ısı pompalı konforu ulaşılabilir bütçeyle almak isteyen çiftler',
      expect: '8 kg ısı pompalı, nem sensörü, çift tüy filtresi, yeni etikette D–E enerji sınıfı, kırışıklık önleme, direkt gider hortumu.',
      skip: 'Kendinden temizlemeli kondenser, buharlı tazeleme, Wi-Fi, 10 kg dev tambur.',
      typicalTrap: 'Isı pompasız eski tip yoğuşmalı makineye ucuz diye yönelmek.',
    },
    {
      tier: 'Dengeli',
      audience: 'Çoğu yeni evli çift için en verimli ve uzun ömürlü tercih',
      expect: '9 kg ısı pompalı, yeni etikette B–C–D enerji, A/B yoğuşma verimliliği, ≤64 dB ses, tambur içi LED ışık, direkt drenaj, hassas/gömlek/hızlı programlar.',
      skip: 'Wi-Fi, çok niş koku kapsülü sistemleri.',
      typicalTrap: 'Çamaşır makinesi 9–10 kg iken kurutmayı 7–8 kg seçmek.',
    },
    {
      tier: 'Üst Segment',
      audience: 'Sık yıkama yapan, bebekli/çocuklu veya en düşük fatura hedefleyen evler',
      expect: '9–10 kg, yeni etikette A–B enerji sınıfı, inverter motor + kompresör, kendinden temizlemeli kondenser, buharlı kırışık azaltma, yün kurutma sepeti, ≤62 dB.',
      skip: 'Yedek parça ve koku kartuşu bağımlılığı yaratan pahalı sarf aksesuarları.',
      typicalTrap: 'Kendinden temizlemeli kondenseri "hiç filtre temizlenmez" sanıp kapak filtresini ihmal etmek.',
    },
  ],
  techTransitions: [
    {
      id: 'km-t1',
      iconKey: 'thermometer',
      from: 'Yoğuşmalı (Rezistanslı, 75°C)',
      to: 'Isı Pompalı (Heat Pump, 50–55°C)',
      whyItMatters: 'Elektrik tüketimini yarıya indirir, kıyafetlerin çekmesini azaltır ve Temmuz 2025 sonrası pazar standardı hâline gelmiştir.',
    },
    {
      id: 'km-t2',
      iconKey: 'tag',
      from: 'Eski A+++ / B karmaşası',
      to: 'Temmuz 2025 Yeni A–G Etiketi',
      whyItMatters: '100 Eco döngüsü kWh değerini, yoğuşma (nem tutma) sınıfını ve ses sınıfını tek bakışta kıyaslamanızı sağlar.',
    },
    {
      id: 'km-t3',
      iconKey: 'filter',
      from: 'Su haznesini her seferinde elle boşaltma',
      to: 'Direkt gider bağlantısı + çift tüy filtresi',
      whyItMatters: 'Kullanım zahmetini sıfırlar ve ev içi toz/evcil hayvan tüyünü hapseder.',
    },
  ],
  marketingTraps: [
    {
      title: 'Kalan Eski Tip Yoğuşmalı Makineleri "Fırsat" Diye Almak',
      reason: 'İlk alım fiyatı düşük görünse de 2 kat elektrik harcar ve yüksek ısıyla kıyafetleri daha çabuk yıpratır.',
    },
    {
      title: 'Koku Kapsülü Sistemleri',
      reason: 'Hoş kokulu çamaşır vaat eder ama sürekli marka özelinde pahalı kapsül almanızı gerektirir; makinenin kurutma kalitesini değiştirmez.',
    },
    {
      title: '"Asla Ütü İstemez" İddiası',
      reason: 'Günlük tişört, havlu ve nevresimde büyük kolaylık sağlar ancak resmi pamuklu gömlekler yine hafif ütü gerektirir.',
    },
    {
      title: 'Wi-Fi ile Uzaktan Başlatma',
      reason: 'Çamaşırı çamaşır makinesinden elinizle çıkarıp kurutmaya attığınız an tuşa basmak zaten 1 saniyedir.',
    },
    {
      title: '10 kg Etiketini Her Kumaş İçin Geçerli Sanmak',
      reason: 'Sentetik ve hassas programlarda makine en fazla 3–4 kg yükle verimli çalışır; tam kapasite sadece pamuklu içindir.',
    },
  ],
  profiles: [
    {
      profile: '1–2 Kişilik Çift',
      summary: 'Haftada 2–3 kez çalışır; sessiz ve kıyafet koruyan 8–9 kg ısı pompalı idealdir.',
      focusSpecs: ['8–9 kg ısı pompalı', 'Nem sensörü + kırışıklık önleme', 'Direkt drenaj hortumu', 'A/B yoğuşma verimi'],
    },
    {
      profile: 'Çocuklu / Bebekli Aile',
      summary: 'Hemen her gün çalışır; enerji sınıfı, hijyen ve geniş tambur kritikleşir.',
      focusSpecs: ['9–10 kg ısı pompalı', 'Yeni A–C enerji sınıfı', 'Hijyen / alerji programı', 'Çift tüy filtresi + çocuk kilidi'],
    },
    {
      profile: 'Küçük Daire / Balkonsuz Ev',
      summary: 'Askı açacak yer olmadığı için kule montajı ve yüksek nem tutma şarttır.',
      focusSpecs: ['Kule montaj aparatı (stacking kit)', 'A veya B yoğuşma sınıfı (banyoda terleme yapmaz)', '≤64 dB ses', 'Gider bağlantısı'],
    },
    {
      profile: 'Geniş Mutfak / Çamaşır Odası',
      summary: 'Yan yana kurulumda üst tezgah alanı kazanılır, kapak açılış yönü önem taşır.',
      focusSpecs: ['9–10 kg', 'Kapı yönü değiştirilebilir tasarım', 'Tambur içi LED ışık', 'Yün sepeti / buharlı tazeleme'],
    },
    {
      profile: 'Bütçe Odaklı Çeyiz',
      summary: 'Isı pompasından asla taviz vermeyin; Wi-Fi ve buhardan vazgeçin.',
      focusSpecs: ['8 kg ısı pompalı', 'Çamaşır + kurutma ikili paket kampanyası', 'Sade panel, standart sensörlü programlar', 'Yaygın servis ağı'],
    },
    {
      profile: 'Uzun Yıllık Kullanım',
      summary: 'Kondenser bakımı kolay, yedek filtreleri ucuz ve inverter motorlu model seçin.',
      focusSpecs: ['İnverter motor/kompresör', 'Kolay erişilen kondenser veya kendinden temizleme', 'Sağlam kapak menteşesi', 'Gider bağlantılı kullanım'],
    },
  ],
  preBuyChecklist: [
    {
      title: 'Yerleşim ve Kule Uyumu',
      items: [
        'Kurutma makinesini koyacağınız alanın genişlik (60 cm), yükseklik (~85 cm) ve derinliğini (genellikle 60–65 cm, çamaşır makinesinden biraz daha derin olabilir) ölçün.',
        'Kule montajı yapılacaksa alttaki çamaşır makinesinin derinliğini ve uyumlu orijinal bağlantı kitini yetkili servisten teyit edin.',
        'Tamamen kapalı, havasız bir dolabın içine gömmeyin; ortam sıcaklığının kışın +5°C altına düşmediği bir yer seçin.',
      ],
    },
    {
      title: 'Altyapı ve Tesisat',
      items: [
        'Ayrı topraklı priz hazırlayın (çamaşır makinesi ve kurutma makinesini ucuz üçlü prize birlikte takmayın).',
        'Su haznesi boşaltmamak için yakında çamaşır makinesi gideri veya süzgeç varsa direkt drenaj bağlantısını kurulumda servise yaptırın.',
      ],
    },
    {
      title: 'Garanti ve Servis',
      items: [
        'Yeni A–G enerji etiketini (Temmuz 2025 sonrası) ve yoğuşma verimliliği harfini doğrulayın.',
        'Çeyiz bekletme (kurulumdan garanti başlatma) şartlarını ve servis kurulum ücretini (kule kiti dahil) önceden öğrenin.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'Kurutma makinesini tamamen kapalı dolapta kapağı kapalı çalıştırmak',
      detail: 'Hava akışı kesildiği için makine aşırı ısınır, çamaşırlar kurumaz ve kompresör arızalanabilir.',
    },
    {
      title: 'Her kurutma sonrası tüy filtresini temizlememek',
      detail: 'Tıkanan filtre hava akışını keser; kurutma süresini 2 katına çıkarır ve elektrik tüketimini artırır.',
    },
    {
      title: 'Kurutma makinesine uygun olmayan kumaşları yüksek programa atmak',
      detail: 'Özellikle %100 yün, baskılı hassas tişört ve elastan yoğun giysilerde bakım etiketindeki kurutma sembolünü kontrol edin.',
    },
    {
      title: 'Kışın don yapan cam balkonda ısı pompalı makine çalıştırmak',
      detail: 'Çok soğuk ortamda ısı pompası gaz devresi verimli çalışamaz ve program saatlerce bitmeyebilir.',
    },
    {
      title: 'Çamaşır makinesiyle kurutmayı aynı ince uzatma kablosuna bağlamak',
      detail: 'İki makine aynı anda çalıştığında yüksek akım çeker; mutlaka sağlam duvar prizi kullanılmalıdır.',
    },
  ],
  faqs: [
    {
      question: 'Isı pompalı ile yoğuşmalı kurutma makinesi arasındaki fiyat farkı kaç yılda çıkar?',
      answer:
        'Isı pompalı bir makine döngü başına ortalama 2 kWh daha az elektrik tüketir. Haftada 3–4 kez kullanım ve 2026 EPDK konut elektrik tarifesiyle yılda yaklaşık 350–450 kWh (kademeye göre ~1.200–2.000 TL) tasarruf sağlanır; aradaki fiyat farkı genelde 2 ila 3,5 yıl içinde tamamen kapanır.',
      relatedHash: '#araclar/isi-pompasi',
      relatedLabel: 'Isı Pompası Geri Ödeme Hesaplayıcıyı aç',
    },
    {
      question: 'Kurutma makinesi kıyafetleri gerçekten çeker mi veya yıpratır mı?',
      answer:
        'Eski tip 75–80°C çalışan rezistanslı makinelerde çekme riski yüksekti. Modern ısı pompalı makineler 50–55°C civarında ve nem sensörüyle kuruttuğu için pamuklu, havlu, nevresim ve günlük kıyafetlerde doğru program seçildiğinde çekme riski çok düşüktür; ancak etiketinde "kurutma makinesine atılmaz" işareti olan hassas yün/ipekleri asarak kurutmalısınız.',
    },
    {
      question: 'Kurutma makinesinde Temmuz 2025 yeni A–G etiketi ne değiştirdi?',
      answer:
        '1 Temmuz 2025 itibarıyla eski A+++/A++/B sistemi kaldırıldı ve A’dan G’ye yeni ölçek zorunlu oldu. Eski A+++ ısı pompalı makineler artık genellikle B, C veya D sınıfında görünür; ayrıca yoğuşma verimliliği ve akustik ses sınıfı (A–D) etikette açıkça belirtilir.',
      relatedHash: '#sozluk',
      relatedLabel: 'Yeni A–G Etiketi terimini incele',
    },
    {
      question: '9 kg çamaşır makinesinin üstüne 8 kg kurutma makinesi konur mu?',
      answer:
        'Fiziksel ölçüler (60×60 cm) uyuyorsa servis aparatıyla üst üste konabilir; ancak 9 kg çamaşır makinesini tam doldurduğunuzda 8 kg kurutma makinesi tek seferde sıkışır ve daha çok kırıştırır. İmkan varsa 9 kg çamaşır makinesine 9 kg kurutma eşleştirin.',
    },
    {
      question: 'Kurutma makinesi banyoya konursa duvarları nemlendirir mi?',
      answer:
        'A veya B yoğuşma verimliliğine sahip güncel bir ısı pompalı makine nemin yaklaşık %85–90’ından fazlasını su haznesine/gidere toplar; banyoda hamam etkisi yaratmaz. Yine de banyo kapısını hafif aralık bırakmak veya havalandırmayı açık tutmak makinenin daha hızlı kurutmasını sağlar.',
    },
    {
      question: 'Kurutma makinesi dolap içine (ankastre gibi) gömülebilir mi?',
      answer:
        'Hayır, ev tipi kurutma makineleri tam ankastre değildir ve çalışırken ön/yan ızgaralardan hava alıp ısı atar. Bir dolabın içine yerleştirilecekse çalışma süresince dolap kapağının mutlaka tamamen açık tutulması gerekir.',
    },
    {
      question: 'Çeyizde kurutma makinesi mi yoksa kurutmalı çamaşır makinesi mi almalıyım?',
      answer:
        'Banyoda üst üste (kule) koyacak yeriniz varsa kesinlikle ayrı iki makine alın. Kurutmalı çamaşır makineleri yıkadığı yükün sadece yarısını kurutabilir, özel tüy filtresine sahip değildir ve genellikle daha çok su ile elektrik harcar.',
      relatedHash: '#araclar/sihirbaz',
      relatedLabel: 'Bana Hangisi Uygun sihirbazını dene',
    },
  ],
  recommendedTools: [
    {
      toolId: 'isi-pompasi',
      title: 'Isı Pompası Geri Ödeme Hesaplayıcı',
      desc: '2026 elektrik kWh fiyatı ve haftalık kullanımına göre yıllık tasarruf ve amortisman süresini hesapla.',
      hash: '#araclar/isi-pompasi',
    },
    {
      toolId: 'sihirbaz',
      title: 'Bana Hangisi Uygun?',
      desc: 'Balkon, banyo alanı ve çamaşır sıklığına göre doğru kurutma kapasitesini bul.',
      hash: '#araclar/sihirbaz',
    },
    {
      toolId: 'butce',
      title: 'Çeyiz Bütçe Planlayıcı',
      desc: 'Kurutma makinesini toplam çeyiz dağılımına ekleyip bütçe dengeni gör.',
      hash: '#araclar/butce',
    },
  ],
};
