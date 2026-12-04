import type { CategoryData } from '../types/guide';

export const tvData: CategoryData = {
  id: 'televizyon',
  shortTitle: 'Televizyon',
  menuDescription: '55 vs 65 inç mesafe, LED / QLED / Mini LED / OLED, 120 Hz, HDMI 2.1 ve akıllı sistemler',
  accentColor: '#BE123C',
  accentTailwindText: 'text-rose-700 dark:text-rose-400',
  accentTailwindBg: 'bg-rose-600',
  seoTitle: 'Televizyon Seçim Rehberi 2026: 55 vs 65 İnç, OLED, Mini LED, QLED ve 120 Hz | ÇeyizPusula',
  seoDescription:
    'Çeyiz için TV alırken 55 vs 65 inç ekran alanı ve oturma mesafesi, LED vs QLED vs Mini LED vs OLED, 60 vs 120 Hz, HDMI 2.1, akıllı sistem ve Türkiye yayın standartları.',
  eyebrow: 'Çeyiz Rehberi · Televizyon · Aralık 2026',
  h1: 'Televizyon Özellikleri 2026: 55 mi 65 İnç mi? OLED, Mini LED ve QLED Farkı Nedir?',
  answerParagraph:
    'Çoğu modern Türkiye salonunda (2,5–3,2 metre oturma mesafesi) 55 veya 65 inç 4K bir televizyon en doğru başlangıçtır; 65 inç ekran, 55 inçe göre köşegenden sadece 10 inç değil, toplam ekran alanı olarak yaklaşık %39,6 daha büyüktür. Gündüz çok güneş alan salonlarda yüksek parlaklıklı Mini LED veya QLED, karanlık odada sinema keyfi için OLED öne çıkar; 8K çözünürlük ise 2026 itibarıyla içerik kıtlığı ve yüksek maliyeti nedeniyle hâlâ gereksizdir.',
  stats: [
    {
      label: '55" → 65" alan farkı',
      value: '+%39,6',
      sublabel: 'gerçek izleme yüzeyi artışı',
    },
    {
      label: '2,5–3,2 m mesafe',
      value: '55"–65"',
      sublabel: '4K için en dengeli aralık',
    },
    {
      label: 'Oyun & spor tazeleme',
      value: '120 Hz',
      sublabel: 'gerçek panel + HDMI 2.1',
    },
    {
      label: 'TR uydu standardı',
      value: 'DVB-S2',
      sublabel: 'Türksat 42°E + TKGS uyumu',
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
      id: 'tv-boyut-mesafe',
      name: 'Ekran Boyutu (43–85 İnç), Fiziksel Ölçüler ve Oturma Mesafesi',
      iconKey: 'tv',
      priority: 'SART',
      priceImpact: '₺₺₺',
      priceNote: '65 inç üstüne çıktıkça fiyat hızlı artar',
      deltaLabel: '+ sinema hissi ve okunaklı altyazı',
      deltaType: 'positive',
      whatIsIt:
        'İnç değeri ekranın sol altından sağ üstüne köşegen uzunluğudur (1 inç = 2,54 cm). Ekran alanı köşegenin karesiyle büyüdüğü için 10 inçlik artış izleme hissini çok ciddi değiştirir.',
      practicalDifference:
        '4K çözünürlük çok keskin olduğu için eski Full HD dönemindeki "yakından bakınca piksel görünür" kuralı geçerli değildir. 2,5–3 metre mesafede 55 inç standart, 65 inç ise çok daha sürükleyici bir deneyim verir.',
      numbersExplained:
        '55 inç TV yaklaşık 123×71 cm (alan ~0,83 m²), 65 inç TV yaklaşık 145×83 cm (alan ~1,16 m², yani ~%39,6 daha büyük ekran alanı) yer kaplar. TV ünitenizin genişliği TV’den en az 15–20 cm daha geniş olmalıdır.',
      whoNeedsIt:
        'Salon koltuğu ile duvar arası mesafeyi metreyle ölçüp boyut seçmek her alıcı için ilk ve en önemli adımdır.',
      marketingTrap:
        'Mağaza duvarları devasa ve çok ışıklı olduğu için 55 inç orada küçük, 75 inç normal görünür; mutlaka evdeki koltuk-duvar mesafenize ve TV ünitenizin uzunluğuna göre karar verin.',
    },
    {
      id: 'tv-panel-teknolojisi',
      name: 'Panel Teknolojisi: LED (VA/IPS), QLED, Mini LED ve OLED / QD-OLED',
      iconKey: 'layers',
      priority: 'SART',
      priceImpact: '₺₺₺',
      priceNote: 'LED/QLED ekonomik-orta; Mini LED ve OLED orta-üst/üst',
      deltaLabel: '+ siyah derinliği, kontrast ve parlaklık',
      deltaType: 'positive',
      whatIsIt:
        'Standart LED’de arka ışık geniş bloklar hâlindedir (VA panel yüksek kontrast, IPS/ADS panel geniş görüş açısı verir). QLED, LED’e renk zenginleştiren Kuantum Nokta katmanı ekler. Mini LED arka ışığı binlerce minik LED’e bölerek bölgesel karartma (local dimming) yapar. OLED ve QD-OLED’de ise her piksel kendi ışığını üretip tamamen sönebilir.',
      practicalDifference:
        'Karanlık odada uzay filmi izlerken standart LED’de siyahlar koyu gri görünür; OLED’de mutlak siyah elde edilir. Çok güneş alan aydınlık bir salonda ise Mini LED’in yüksek parlaklığı yansımaları bastırarak net görüntü verir.',
      numbersExplained:
        'Giriş seviye LED/QLED: ~250–400 nit parlaklık. Orta-üst Mini LED: ~1.000–3.000+ nit tepe parlaklık. Güncel 2025–2026 OLED / QD-OLED: ~800–2.000+ nit tepe parlaklık ve sonsuz kontrast.',
      whoNeedsIt:
        'Gündüz TV/haber/spor ağırlıklı aydınlık salonlar için QLED veya Mini LED; akşam karanlıkta film/dizi ve konsol oyunu sevenler için OLED veya yüksek bölgeli Mini LED.',
      marketingTrap:
        'Piyasadaki her "QLED" aynı değildir: yerel karartmasız (local dimming’siz) 60 Hz giriş seviye bir QLED, iyi bir Mini LED ile aynı sınıfta değildir. Panel teknolojisi kadar yerel karartma ve parlaklık da sorulmalıdır.',
    },
    {
      id: 'tv-parlaklik-hdr',
      name: 'Parlaklık (Nit), Yerel Karartma (Local Dimming) ve HDR Formatları',
      iconKey: 'sun',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'Gerçek HDR performansı orta-üst segmentte başlar',
      deltaLabel: '+ film ve belgesellerde canlı ışık/gölge detayı',
      deltaType: 'positive',
      whatIsIt:
        'HDR (Yüksek Dinamik Aralık), bir sahnedeki en parlak güneş ışığıyla en karanlık gölge detayını aynı anda göstermektir. Başlıca formatlar: HDR10 (temel), HLG (uydu yayını), Dolby Vision (Netflix/Disney+/Apple TV’de yaygın) ve HDR10+ (Prime Video/Samsung).',
      practicalDifference:
        'Kutusunda "HDR Destekli" yazan 300 nitlik ucuz bir TV, HDR sinyali sadece okuyabilir ama gerçek HDR parlaklığını gösteremez; hatta karanlık sahneler daha da karanlık çıkabilir.',
      numbersExplained:
        'Tatmin edici bir HDR deneyimi için en az 500–600 nit tepe parlaklık ve donanımsal yerel karartma (veya OLED panel) gerekir. Samsung TV’ler HDR10+ desteklerken Dolby Vision sunmaz; LG, TCL, Hisense gibi markaların çoğu ikisini birlikte sunar (modele göre doğrulayın).',
      whoNeedsIt:
        'Netflix, Prime Video, Apple TV+ ve 4K Blu-ray/konsol içeriği tüketen çiftler için gerçek HDR + yerel karartma büyük görsel fark yaratır.',
      marketingTrap:
        '"HDR10 / Dolby Vision destekli" etiketi artık en ucuz TV’lerde bile yazılımsal olarak var; gerçek farkı yaratan şey format logosu değil panelin nit parlaklığı ve karartma donanımıdır.',
    },
    {
      id: 'tv-yenileme-hizi',
      name: 'Gerçek Yenileme Hızı (50/60 Hz vs 100/120/144 Hz) ve "Efekt Hızı" Aldatmacası',
      iconKey: 'activity',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'Gerçek 120 Hz orta-üst segmentten başlar',
      deltaLabel: '+ akıcı maç ve yırtılmasız oyun görüntüsü',
      deltaType: 'positive',
      whatIsIt:
        'Ekranın saniyede görüntüyü fiziksel olarak kaç kez yenilediğidir (50/60 Hz veya 100/120/144 Hz).',
      practicalDifference:
        'Futbol maçlarında hızlı top hareketlerinde ve PlayStation 5 / Xbox Series X gibi yeni nesil konsollarda 120 Hz panel çok daha net ve akıcı hareket verir. Yalnızca normal ulusal TV ve dizi izleyenler için 60 Hz de gayet yeterlidir.',
      numbersExplained:
        'Türkiye’de ulusal TV yayınları 50 Hz, sinema filmleri 24 fps, PS5/Xbox Series X performans modları ise 60–120 fps’dir.',
      whoNeedsIt:
        'Konsol oyuncuları ve sık spor/futbol izleyenler için gerçek 100/120 Hz panel çok değerlidir; sadece dizi/haber izleyen bütçe odaklı çiftler 60 Hz ile tasarruf edebilir.',
      marketingTrap:
        'Kataloglarda yazan "PQI 2400", "CMR 1200 Hz", "TruMotion 200", "SMR 1000" gibi kocaman sayılar GERÇEK yenileme hızı değildir! Bunlar yazılım efekt puanıdır; mağazada her zaman "Doğal/Gerçek Panel Hızı (Native Refresh Rate) 60 Hz mi 120 Hz mi?" diye sorun.',
    },
    {
      id: 'tv-hdmi-oyun',
      name: 'HDMI 2.1, VRR, ALLM, eARC ve Bağlantı Portları',
      iconKey: 'cable',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: '120 Hz modellerin çoğunda en az 2 adet HDMI 2.1 gelir',
      deltaLabel: '+ konsol ve soundbar uyumu',
      deltaType: 'positive',
      whatIsIt:
        'HDMI 2.1, yüksek veri hızıyla 4K çözünürlükte 120 Hz görüntü aktarır. VRR oyunlarda ekran yırtılmasını önler, ALLM konsol açılınca TV’yi otomatik düşük gecikme (Oyun) moduna alır. eARC ise soundbar’a sıkıştırmasız Dolby Atmos sesi taşır.',
      practicalDifference:
        'En az 3 (tercihen 4) HDMI girişi; uydu/TV kutusu + oyun konsolu + soundbar + dizüstü bağlantılarında kablo sök-tak zahmetini bitirir. eARC portu sayesinde tek kumandayla soundbar sesini açıp kapatabilirsiniz.',
      numbersExplained:
        'Oyun için giriş gecikmesi (input lag) 15 ms’nin altında olmalıdır (güncel oyun modlu TV’lerde ~5–12 ms civarıdır).',
      whoNeedsIt:
        'PS5/Xbox/PC bağlayacaklar için HDMI 2.1 + VRR + ALLM şarttır; soundbar alacak herkes için eARC portunun bulunması gerekir.',
      marketingTrap:
        'Bazı 60 Hz TV’ler yalnızca eARC veya ALLM desteklediği için kutuya "HDMI 2.1" yazabilir ama 4K 120 Hz desteklemez; oyuncuysanız "4K 120 Hz destekli HDMI 2.1" ifadesini doğrulayın.',
    },
    {
      id: 'tv-akilli-sistem',
      name: 'Akıllı TV İşletim Sistemi (Google TV, Tizen, webOS, VIDAA) ve Güncelleme',
      iconKey: 'smartphone',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: 'Markaya bağlı olarak gelir; işlemci hızı seriye göre değişir',
      deltaLabel: '+ akıcı menü ve yerli uygulama desteği',
      deltaType: 'positive',
      whatIsIt:
        'TV’deki Netflix, YouTube, BluTV, TOD, Exxen, Gain, Tabii, Disney+ ve Prime Video gibi uygulamaları çalıştıran işletim sistemidir: Samsung’da Tizen, LG’de webOS, TCL/Sony/bazı yerlilerde Google TV (Android TV), Hisense’te VIDAA.',
      practicalDifference:
        'Google TV en geniş uygulama kütüphanesine sahiptir. Tizen ve webOS yıllardır Türkiye’deki yerel platformların çoğunu sorunsuz destekler ve hızlıdır; ayrıca LG ve Samsung yeni nesil serilerde uzun yıllar işletim sistemi güncelleme taahhüdü vermektedir (modele göre doğrulayın).',
      numbersExplained:
        'Giriş seviye işlemcili ucuz akıllı TV’ler 2–3 yıl sonra menülerde kasmaya başlayabilir; böyle bir durumda bile harici bir Google TV / Apple TV kutusuyla TV’yi yıllarca güncel tutabilirsiniz.',
      whoNeedsIt:
        'Kullandığınız yerli dijital yayın uygulamalarının (TOD, Tabii, Exxen, BluTV vb.) seçtiğiniz işletim sisteminde resmi uygulaması olduğunu almadan önce kontrol edin.',
      marketingTrap:
        'Çok ucuz "Smart TV" diye satılan isimsiz/kapalı işletim sistemli modellerde popüler Türk uygulamaları hiç bulunmayabilir; işletim sistemi adını mutlaka kontrol edin.',
    },
    {
      id: 'tv-turkiye-yayin-ses',
      name: 'Türkiye Yayın Standartları (DVB-S2 / TKGS / DVB-T2) ve Ses (Soundbar İhtiyacı)',
      iconKey: 'radio',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: 'Dahili uydu alıcı standart; iyi ses için soundbar opsiyonel',
      deltaLabel: '+ tek kumandayla Türksat HD/4K izleme',
      deltaType: 'positive',
      whatIsIt:
        'Dahili DVB-S2 uydu alıcı, harici kutu olmadan Türksat 42°E çanak anten kablosunu doğrudan TV’ye takmanızı sağlar. TKGS (Türksat Kanal Güncelleme Sistemi) frekans değişimlerini otomatik günceller. DVB-T2 ise Türkiye’de Çamlıca gibi kulelerden altyapısı ilerleyen karasal sayısal yayın standardıdır.',
      practicalDifference:
        'Ağustos 2026’daki Türksat 3A geçişinde olduğu gibi frekans değişikliklerinde TKGS destekli TV’ler kanalları zahmetsizce günceller. Ses tarafında ise modern TV’ler çok ince olduğu için hoparlörler (genelde 2×10 W = 20 W) normal yayında yeterlidir ama sinema bası zayıftır.',
      numbersExplained:
        'Standart TV ses gücü 20 W civarındadır; 40–60 W dahili subwoofer’lı üst modeller biraz daha tok ses verir ama gerçek sinema hissi için uygun fiyatlı bir 2.1/3.1 eARC soundbar çoğu dahili TV hoparlöründen daha iyidir.',
      whoNeedsIt:
        'Uydu kullanan her Türk evi için dahili DVB-S2 (tercihen TKGS’li) şarttır. Film ve müzik keyfi yüksek olanlar bütçenin bir kısmını TV hoparlörü yerine ayrı soundbar’a ayırabilir.',
      marketingTrap:
        'TV üzerindeki "Dolby Atmos Destekli" logosu tek başına sinema salonu sesi vermez; 20 W ince hoparlörde Atmos yalnızca yazılımsal işlemedir, gerçek etkisi eARC ile harici soundbar bağlandığında ortaya çıkar.',
    },
    {
      id: 'tv-cozunurluk-8k',
      name: 'Çözünürlük: Full HD vs 4K UHD vs 8K (8K Gerekli mi?)',
      iconKey: 'monitor',
      priority: 'GEREKSIZ',
      priceImpact: '₺₺₺',
      priceNote: '4K artık standart; 8K çok yüksek ve gereksiz maliyet',
      deltaLabel: '− 8K için içerik yok ve tüketim yüksek',
      deltaType: 'negative',
      whatIsIt:
        '4K (3840×2160) ekranda ~8,3 milyon piksel, 8K (7680×4320) ise ~33 milyon piksel barındırır.',
      practicalDifference:
        '43 inç ve üzeri salon TV’lerinin tamamında 4K standarttır ve net görüntü verir. 8K çözünürlükte ise Aralık 2026 itibarıyla ne Türkiye uydu yayınlarında ne de Netflix/Disney+ gibi platformlarda düzenli içerik vardır; üstelik 2,5–3 metre mesafeden insan gözü 65 inçte 4K ile 8K farkını ayırt edemez.',
      numbersExplained:
        'Aynı boyutta 8K TV’ler daha yüksek elektrik tüketir (yeni A–G TV etiketinde genellikle G sınıfında kalır) ve bütçeyi boşa zorlar.',
      whoNeedsIt:
        '4K UHD her salon için idealdir; 8K’yı şimdilik rahatlıkla eleyip aynı bütçeyi daha kaliteli bir 4K OLED veya 4K Mini LED panele yatırın.',
      marketingTrap:
        '"Geleceğe yatırım olsun diye 8K alın" söylemi televizyonlarda işlemez; 8K yayın yaygınlaşana kadar TV’nin kendi ömrü zaten dolmuş olacaktır.',
    },
    {
      id: 'tv-kurulum-yansima-enerji',
      name: 'Yansıma Kaplaması, Görüş Açısı, VESA Askı, Ayak Tipi ve Enerji Etiketi',
      iconKey: 'maximize',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Mat/yansıma önleyici kaplama ve orta ayak orta-üstte yaygın',
      deltaLabel: '+ güneşli salonda netlik ve ünite uyumu',
      deltaType: 'positive',
      whatIsIt:
        'TV’nin pencere ışığını ne kadar yansıttığı, yandan bakıldığında renklerin solup solmadığı, duvara asmak için VESA vida standardı ve sehpa ayağının ortadan mı yoksa iki uçtan mı bastığıdır.',
      practicalDifference:
        'İki kenardan geniş ayakları olan 65 inç bir TV, 130 cm’lik dar bir TV ünitesine sığmaz; ortadan tek ayaklı modeller dar sehpada büyük kurtarıcıdır. Geniş L koltukta yandan izleyenler için OLED veya IPS/geniş açılı katmanlı panellerde renk solması yaşanmaz.',
      numbersExplained:
        'Yeni A–G TV enerji etiketinde SDR ve HDR için 1.000 saatlik kWh tüketimi ayrı ayrı yazılır. Modern büyük 4K/HDR TV’lerin çoğunun E, F veya G sınıfında görünmesi normaldir (ölçek çok sıkıdır); günde 4 saat izlemede 100 W fark yılda ~146 kWh eder.',
      whoNeedsIt:
        'Pencere karşısına TV koyacaklar yansıma kaplamasına; dar TV ünitesi olanlar ayak genişliğine veya VESA duvar askısına mutlaka bakmalıdır.',
      marketingTrap:
        'TV enerji etiketinde "F" veya "G" görmek o TV’nin arızalı veya korkunç elektrik yaktığı anlamına gelmez; yüksek parlaklıklı tüm büyük Mini LED ve OLED TV’ler sıkı AB HDR sınırı nedeniyle genelde F–G bandındadır.',
    },
  ],
  expertTips: [
    {
      title: 'Mağazada "Canlı / Dinamik (Vivid)" showroom moduna aldanmayın',
      body: 'Televizyonlar mağazada parlaklık ve renk doygunluğu sonuna kadar açılmış özel "Mağaza/Demo" modunda ve çok yüksek kaliteli demo videolarla sergilenir. Kıyaslama yaparken kumandadan "Film / Sinema / Filmmaker" modunu açtırıp normal bir HD yayın veya YouTube videosu izleyin.',
    },
    {
      title: 'İki kenar ayaklı TV almadan önce sehpanızın uzunluğunu ölçün',
      body: '65 inç bir TV’nin kenar ayakları arası mesafe 110–135 cm’ye ulaşabilir. Sehpanız darsa ortadan tek ayaklı bir model seçin ya da TV’yi VESA uyumlu sağlam bir askı aparatıyla duvara monte edin (göz hizası ekranın ortasına veya alt üçte birine denk gelmelidir).',
    },
    {
      title: 'Bütçeyi büyütmek yerine "kaliteli 55 inç mi, giriş seviye 65 inç mi?" dengesini iyi kurun',
      body: '3 metreden uzaktan izliyorsanız büyük ekran (65 inç) deneyimi çok etkiler; ancak çok karanlık odada sinema izliyorsanız ve 2,3 metreden bakıyorsanız giriş seviye soluk bir 65 inç LED yerine kaliteli 55 inç Mini LED veya OLED çok daha tatmin edici olur.',
    },
    {
      title: 'Kurulumda "ölü piksel" ve "ışık sızması" kontrolünü servis gitmeden yapın',
      body: 'Yetkili servis TV’yi kurup açtığında YouTube’dan düz siyah, beyaz, kırmızı ve gri ekran testi açarak ölü piksel, belirgin bulutlanma veya kenar darbesi olup olmadığını ilk gün kontrol edin.',
    },
  ],
  comparisons: [
    {
      id: 'tv-55-65',
      title: '55 İnç vs 65 İnç Televizyon (Gerçek Fark Nedir?)',
      optionALabel: '55 İnç (139 cm)',
      optionBLabel: '65 İnç (164 cm)',
      rows: [
        {
          criterion: 'Yaklaşık dış boyut (G × Y)',
          optionA: '~123 × 71 cm',
          optionB: '~145 × 83 cm',
          diff: '+22 cm genişlik, +12 cm yükseklik',
          diffTone: 'neutral',
        },
        {
          criterion: 'Gerçek ekran alanı',
          optionA: '~0,83 m² (8.340 cm²)',
          optionB: '~1,16 m² (11.645 cm²)',
          diff: '+ %39,6 daha geniş görüntü alanı',
          diffTone: 'b',
        },
        {
          criterion: 'İdeal 4K oturma mesafesi',
          optionA: '2,0 – 2,8 metre',
          optionB: '2,5 – 3,6 metre',
          diff: '2,7 m üstünde 65" belirgin fark yaratır',
          diffTone: 'b',
        },
        {
          criterion: 'Önerilen TV ünitesi genişliği',
          optionA: 'En az 140–150 cm',
          optionB: 'En az 165–180 cm (veya duvar montajı)',
          diff: 'Küçük salonda ünite uyumu kontrol edilmeli',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Oturma mesafeniz 2,6 metrenin üzerindeyse ve duvar/ünite alanınız 165+ cm ise 65 inç neredeyse %40 daha büyük ekranıyla çok daha tatmin edici olur; 2–2,5 metrelik kompakt salonlarda 55 inç idealdir.',
    },
    {
      id: 'tv-mesafe-tablosu',
      title: 'Oturma Mesafesine Göre İnç Seçim Tablosu (2 m – 4 m)',
      optionALabel: 'Dengeli Günlük İzleme (4K)',
      optionBLabel: 'Sinema / Sürükleyici İzleme (4K)',
      rows: [
        {
          criterion: '2,0 metre mesafe',
          optionA: '43" – 50" inç',
          optionB: '55" inç',
          diff: '55" üstü göz yorabilir',
          diffTone: 'neutral',
        },
        {
          criterion: '2,5 metre mesafe',
          optionA: '55" inç',
          optionB: '65" inç',
          diff: 'En popüler çift salonu ölçüsü',
          diffTone: 'b',
        },
        {
          criterion: '3,0 metre mesafe',
          optionA: '65" inç',
          optionB: '65" – 75" inç',
          diff: '55" bu mesafede küçük kalmaya başlar',
          diffTone: 'b',
        },
        {
          criterion: '3,5 metre mesafe',
          optionA: '65" – 75" inç',
          optionB: '75" inç',
          diff: '+ 75" altyazı ve detayda rahatlatır',
          diffTone: 'b',
        },
        {
          criterion: '4,0+ metre mesafe',
          optionA: '75" inç',
          optionB: '75" – 85" inç',
          diff: 'Geniş salonlarda dev ekran şart',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: 4K içerikte göz mesafesini metre cinsinden ölçüp yukarıdaki tablodan seçin; arada kalırsanız ve bütçeniz elveriyorsa bir üst boyutu seçen kullanıcıların pişmanlık oranı çok daha düşüktür.',
    },
    {
      id: 'tv-panel-kars',
      title: 'LED vs QLED vs Mini LED vs OLED (Hangi Oda & Kullanım?)',
      optionALabel: 'LED / Giriş QLED',
      optionBLabel: 'Mini LED / OLED',
      rows: [
        {
          criterion: 'Gündüz aydınlık salon performansı',
          optionA: 'Orta (yansıma ve düşük parlaklık zorlayabilir)',
          optionB: 'Mini LED en parlak (lider) · Yeni OLED’ler çok iyi',
          diff: '+ Aydınlık odada Mini LED öne çıkar',
          diffTone: 'b',
        },
        {
          criterion: 'Karanlık odada film & siyah derinliği',
          optionA: 'Siyahlar hafif gri görünür',
          optionB: 'OLED mutlak siyah (lider) · Mini LED çok güçlü',
          diff: '+ Sinemada OLED rakipsiz',
          diffTone: 'b',
        },
        {
          criterion: 'Haber kanalı / sabit logo riski',
          optionA: 'Ekran yanığı riski yok',
          optionB: 'Mini LED’de yanık riski yok · OLED’de günde 8+ saat sabit logo önerilmez',
          diff: '+ Yoğun haber/borsa ekranında Mini LED risksiz',
          diffTone: 'a',
        },
        {
          criterion: 'Fiyat-performans',
          optionA: 'En ekonomik ve yaygın',
          optionB: 'Mini LED büyük ekranda daha erişilebilir · OLED üst segment',
          diff: 'Bütçeye göre QLED/Mini LED dengeli',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: Aydınlık salonda gündüz-gece karma kullanım ve uzun ömür için Mini LED (bütçe kısıtlıysa yerel karartmalı QLED); akşam karanlıkta sinema ve konsol keyfi için OLED en iyi tercihtir.',
    },
    {
      id: 'tv-60-120hz',
      title: 'Gerçek 60 Hz vs 120 Hz Panel',
      optionALabel: 'Gerçek 50/60 Hz',
      optionBLabel: 'Gerçek 100/120 Hz (+144 Hz)',
      rows: [
        {
          criterion: 'Ulusal TV, YouTube, Netflix dizi/film',
          optionA: 'Tamamen yeterli ve akıcı',
          optionB: '24 fps sinema filmlerinde daha doğal 5:5 kare eşlemesi',
          diff: 'Normal izlemede fark sınırlı',
          diffTone: 'neutral',
        },
        {
          criterion: 'Futbol / basketbol maçları',
          optionA: 'Hızlı paslarda hafif bulanıklık olabilir',
          optionB: 'Çok daha keskin ve akıcı hareket takibi',
          diff: '+ Spor tutkunları farkı hemen görür',
          diffTone: 'b',
        },
        {
          criterion: 'PS5 / Xbox Series X / PC Oyun',
          optionA: 'En fazla 60 fps, VRR çoğunlukla yok',
          optionB: '4K 120 fps + VRR + HDMI 2.1 tam deneyim',
          diff: '+ Oyuncular için 120 Hz şart',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Evde yeni nesil oyun konsolu veya yoğun spor/maç izleme alışkanlığı yoksa 60 Hz panel bütçeyi korur; oyun ve spor varsa gerçek 120 Hz + HDMI 2.1 arayın.',
    },
    {
      id: 'tv-smart-os',
      title: 'Akıllı TV Sistemleri: Google TV vs Tizen (Samsung) vs webOS (LG)',
      optionALabel: 'Google TV (TCL, Sony, bazı yerliler)',
      optionBLabel: 'Tizen (Samsung) / webOS (LG)',
      rows: [
        {
          criterion: 'Uygulama çeşitliliği',
          optionA: 'Play Store ile en geniş uygulama ve yan uygulama esnekliği',
          optionB: 'Popüler küresel ve Türkiye uygulamalarının tamamına yakını mevcut',
          diff: '+ Google TV en esnek ekosistem',
          diffTone: 'a',
        },
        {
          criterion: 'Arayüz hızı ve kumanda',
          optionA: 'İyi işlemcide akıcı, giriş modellerde yavaşlayabilir',
          optionB: 'Donanıma özel optimize; LG Sihirli Kumanda ve Samsung güneş enerjili kumanda pratik',
          diff: '+ Tizen ve webOS kararlı çalışır',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Üç büyük işletim sistemi de Türkiye’deki ana yayın platformlarını destekler; kararınızı işletim sisteminden çok panel kalitesi, parlaklık ve servis ağına göre verin (işletim sistemi ileride harici bir TV kutusuyla her zaman yenilenebilir).',
    },
    {
      id: 'tv-ayni-inc-fiyat',
      title: 'Aynı İnçte (Örn. İki 55" TV) Neden 2–3 Kat Fiyat Farkı Var?',
      optionALabel: 'Giriş Seviye 55" 4K TV',
      optionBLabel: 'Üst Segment 55" 4K TV',
      rows: [
        {
          criterion: 'Arka aydınlatma & kontrast',
          optionA: 'Doğrudan/kenar LED, yerel karartma yok (~300 nit)',
          optionB: 'Yüzlerce bölgeli Mini LED veya OLED (~1.200+ nit)',
          diff: '+ Görüntü kalitesinde gece-gündüz farkı',
          diffTone: 'b',
        },
        {
          criterion: 'Panel hızı & işlemci',
          optionA: '60 Hz, temel görüntü yükseltme (upscaling)',
          optionB: '120–144 Hz, HD yayını 4K’ya çok net işleyen güçlü işlemci',
          diff: '+ Ulusal HD kanallar bile daha net görünür',
          diffTone: 'b',
        },
        {
          criterion: 'Malzeme, ses ve bağlantı',
          optionA: 'Plastik çerçeve, 20 W hoparlör, 2–3 HDMI 2.0',
          optionB: 'İnce metal gövde, güçlü ses, 4× HDMI 2.1 + yansıma kaplaması',
          diff: '+ Uzun vadeli kalite farkı',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: "İkisi de 55 inç 4K Smart TV" cümlesi yalnızca boyutu ve piksel sayısını anlatır; asıl fiyat farkını panelin parlaklığı, karartma bölgeleri, 120 Hz hızı ve görüntü işleme çipi belirler.',
    },
  ],
  budgetNote:
    'Televizyonlarda ekran boyutu büyüdükçe aynı panel teknolojisinin fiyatı belirgin artar. Aralık 2026 itibarıyla Samsung, LG, TCL, Hisense ve yerli markaların (Vestel, Arçelik, Beko, Regal) güncel kampanya ve 2/3 yıl garanti koşullarını karşılaştırın.',
  budgetTiers: [
    {
      tier: 'Ekonomik',
      audience: 'Günlük TV, haber ve arada dizi izleyen bütçe odaklı çiftler',
      expect: '50–55 inç 4K UHD, LED veya giriş QLED, 60 Hz, Google TV / Tizen / webOS, dahili DVB-S2 uydu alıcı, 3 HDMI.',
      skip: '120 Hz, Mini LED, OLED, Dolby Vision yüksek nit HDR, 8K.',
      typicalTrap: 'Çok ucuz, kapalı işletim sistemli (yerli uygulaması olmayan) veya servis ağı belirsiz bilinmeyen marka almak.',
    },
    {
      tier: 'Dengeli',
      audience: 'Film, dizi, maç ve uzun yıllar keyifle izlemek isteyen çoğu çift',
      expect: '55–65 inç 4K, orta-üst QLED veya erişilebilir Mini LED (yerel karartmalı), 120 Hz (spor/oyun varsa), HDMI 2.1 + eARC, akıcı işlemci, iyi yansıma kontrolü.',
      skip: '8K çözünürlük, ultra ince galeri tasarımına ödenen yüksek kozmetik farklar.',
      typicalTrap: 'Yerel karartması olmayan 60 Hz bir QLED’e sırf marka/isim yüzünden Mini LED parası ödemek.',
    },
    {
      tier: 'Üst Segment',
      audience: 'Ev sineması tutkunu, yeni nesil konsol oyuncusu veya çok aydınlık geniş salon',
      expect: '65–75 inç 4K OLED / QD-OLED (karanlık oda) veya üst seviye yüksek bölgeli Mini LED (aydınlık oda), 120–144 Hz, 4× HDMI 2.1, VRR, güçlü upscaling işlemci + harici soundbar bütçesi.',
      skip: '8K TV’ler (içerik yok, verimsiz).',
      typicalTrap: 'Günde 10 saat sabit haber şeridi açık kalan eve OLED alıp ekran koruma ayarlarını kapatmak.',
    },
  ],
  techTransitions: [
    {
      id: 'tv-t1',
      iconKey: 'tv',
      from: 'Standart arka aydınlatmalı LED',
      to: 'Bölgesel karartmalı Mini LED / OLED',
      whyItMatters: 'Siyah sahnelerdeki gri bulutlanmayı ortadan kaldırır, HDR film ve dizilerde gerçek sinema kontrastı sunar.',
    },
    {
      id: 'tv-t2',
      iconKey: 'activity',
      from: '60 Hz + HDMI 2.0',
      to: 'Gerçek 120–144 Hz + HDMI 2.1 (VRR/ALLM)',
      whyItMatters: 'Yeni nesil oyun konsolları ve hızlı spor yayınlarında pürüzsüz, gecikmesiz görüntü sağlar.',
    },
    {
      id: 'tv-t3',
      iconKey: 'radio',
      from: 'Harici uydu kutusu + çift kumanda',
      to: 'Dahili DVB-S2 (TKGS) + DVB-T2 + tek akıllı kumanda',
      whyItMatters: 'Türksat frekans güncellemelerini otomatik alır, kablo ve ikinci kumanda karmaşasını bitirir.',
    },
  ],
  marketingTraps: [
    {
      title: '"1200 Hz / 2400 PQI" Sahte Yenileme Hızı Puanları',
      reason: 'Bunlar yazılımsal hareket puanlarıdır; panelin gerçek (native) yenileme hızı çoğu zaman 50/60 Hz’dir.',
    },
    {
      title: '8K TV’ye Gelecek Yatırımı Diye İki Kat Para Ödemek',
      reason: '2026 itibarıyla 8K yayın ve akış içeriği yok denecek kadar azdır; aynı bütçeyle çok daha iyi bir 4K Mini LED veya OLED alırsınız.',
    },
    {
      title: '300 Nitlik Giriş TV’de "HDR10+ / Dolby Vision" Logosu',
      reason: 'Panel yeterli parlaklık ve yerel karartmaya sahip değilse HDR logosu gerçek HDR kalitesi vermez.',
    },
    {
      title: 'Mağazada Showroom Demo Videosuyla Karar Vermek',
      reason: 'Aşırı parlak ve yavaş çekim 4K demolar her TV’yi harika gösterir; gerçek kalite karanlık sinema sahnelerinde ve normal HD ulusal yayında ortaya çıkar.',
    },
    {
      title: 'İnce TV’de "Dolby Atmos" Yazısına Güvenip Sinema Sesi Beklemek',
      reason: 'Fiziksel akustik hacmi olmayan 20 W hoparlörler derin bas üretemez; gerçek sinema sesi ayrı bir soundbar ile alınır.',
    },
    {
      title: 'Her QLED’i Üst Segment Sanmak',
      reason: 'QLED yalnızca renk filtresidir; yerel karartması ve 120 Hz’i olmayan giriş QLED’ler ile yüksek bölgeli Mini LED QLED’ler bambaşka sınıflardadır.',
    },
  ],
  profiles: [
    {
      profile: '1–2 Kişilik Çift (Karma Kullanım)',
      summary: 'Akşam Netflix/YouTube, hafta sonu maç ve günlük ulusal yayınlar.',
      focusSpecs: ['55" veya 65" 4K', 'Yerel karartmalı QLED veya Mini LED', 'Google TV / Tizen / webOS', 'DVB-S2 (TKGS) + eARC'],
    },
    {
      profile: 'Çocuklu / Aydınlık Salon Ailesi',
      summary: 'Gündüz çizgi film/TV açık, geniş açıdan izleme ve ekran yanığı riski olmamalı.',
      focusSpecs: ['55"–65" Mini LED veya IPS/QLED', 'Yüksek parlaklık + yansıma önleme', 'Ekran yanığı riski sıfır (LED/Mini LED)', 'Sağlam duvar montajı (devrilme önleme)'],
    },
    {
      profile: 'Küçük Salon / 2–2,5 m Mesafe',
      summary: 'Abartılı dev ekran göz yorar; keskin ve kaliteli 50"–55" çok daha dengelidir.',
      focusSpecs: ['50" veya 55" 4K', 'Dar sehpa için orta tek ayak veya VESA duvar askısı', 'OLED veya kompakt Mini LED'],
    },
    {
      profile: 'Geniş Salon / Ev Sineması',
      summary: '3+ metre mesafe, akşam loş ışıkta film ve dizi tutkusu.',
      focusSpecs: ['65" veya 75" 4K', 'OLED (karanlık) veya üst Mini LED (aydınlık)', 'Dolby Vision / HDR10+', 'eARC uyumlu harici soundbar'],
    },
    {
      profile: 'Oyun Konsolu / Spor Odaklı',
      summary: 'PS5 / Xbox Series X ve canlı futbol yayınlarında akıcılık şart.',
      focusSpecs: ['Gerçek 120–144 Hz panel', 'En az 2× tam bant HDMI 2.1', 'VRR + ALLM + düşük input lag (<12 ms)', 'OLED veya hızlı tepkili Mini LED'],
    },
    {
      profile: 'Bütçe Odaklı Çeyiz',
      summary: 'Sürdürülebilir akıllı sistem ve doğru boyutla gereksiz lüksten kaçının.',
      focusSpecs: ['55" 4K 60 Hz QLED/LED', 'Bilinen yaygın servisli marka', 'Google TV / Tizen / webOS', 'Gerekirse ileride eklenebilecek soundbar için eARC'],
    },
  ],
  preBuyChecklist: [
    {
      title: 'Ölçü ve Salon Uyumu',
      items: [
        'Koltukta oturduğunuz göz hizasından TV duvarına/ünitesine tam mesafeyi ölçün.',
        'TV ünitenizin uzunluğunu ve TV’nin ayak genişliğini (iki kenar ayak vs orta ayak) karşılaştırın.',
        'Pencerenin TV ekranına doğrudan karşıdan vurup vurmadığını kontrol edin.',
      ],
    },
    {
      title: 'Bağlantı ve Teknik Doğrulama',
      items: [
        'Gerçek panel yenileme hızını (60 Hz mi 120 Hz mi), yerel karartma olup olmadığını ve HDMI 2.1 sayısını teknik föyden doğrulayın.',
        'Kullandığınız yerli uygulamaların (TOD, Tabii, BluTV vb.) ve TKGS uydu güncellemesinin bulunduğunu kontrol edin.',
        'Duvar prizlerinin, uydu anten çıkışının ve Ethernet/Wi-Fi sinyalinin TV arkasında düzgün konumlandığından emin olun.',
      ],
    },
    {
      title: 'Teslimat ve Garanti',
      items: [
        'Kutu gelince ASLA kendiniz açmayın; panel kırığı/çatlağı garanti kapsamına yalnızca yetkili servis kutuyu açtığında girer!',
        'Servis kurulumu ücretsiz mi, duvar askı aparatı kutuda mı ücretli mi önceden öğrenin.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'TV kutusunu yetkili servis gelmeden açıp denemek',
      detail: 'Kargo sırasında panel çatlamışsa kutuyu kendiniz açtığınızda "kullanıcı hatası" sayılma riski çok yüksektir; büyük ekran TV’lerde kutuyu mutlaka servis açmalıdır.',
    },
    {
      title: 'Duvara çok yüksek monte etmek',
      detail: 'TV’yi şömine üstü gibi tavana yakın asmak boyun ağrısı yapar; otururken göz hizanız ekranın tam ortasına veya alt üçte birine gelmelidir.',
    },
    {
      title: '60 Hz TV’yi "CMR 1000 Hz" yazısına bakıp 120 Hz sanmak',
      detail: 'Sadece üretici teknik tablosundaki gerçek (native) yenileme hızı geçerlidir.',
    },
    {
      title: '3,2 metre mesafeye bütçe kalsın diye 43–50 inç almak',
      detail: 'İlk haftadan sonra altyazıları okumakta zorlanır ve ekranın küçüklüğünden pişman olursunuz.',
    },
    {
      title: 'İki kenar ayaklı 65" TV’yi 120 cm sehpaya koymaya çalışmak',
      detail: 'Ayaklar sehpadan taşar; önceden ayak aralığını ölçmek veya duvar askısı planlamak şarttır.',
    },
  ],
  faqs: [
    {
      question: '55 inç mi 65 inç mi almalıyım? Aradaki fark gerçekten büyük mü?',
      answer:
        'Evet, 65 inç ekran 55 inçe göre toplam izleme alanı bakımından yaklaşık %39,6 daha büyüktür. Oturma mesafeniz 2,6 metreden fazlaysa ve TV üniteniz/duvarınız uygunsa 65 inç çok daha sinematik bir deneyim sunar; 2–2,5 metrelik küçük salonlarda 55 inç daha dengelidir.',
      relatedHash: '#araclar/tv-mesafe',
      relatedLabel: 'TV Mesafe Hesaplayıcıyı kullan',
    },
    {
      question: 'Gündüz güneş alan aydınlık salon için OLED mi Mini LED mi daha iyi?',
      answer:
        'Çok güneş alan, perdelerin genelde açık durduğu aydınlık salonlarda yüksek tepe parlaklığı ve sıfır ekran yanığı riski nedeniyle Mini LED (veya yansıma önleyici iyi QLED) daha avantajlıdır. Akşam loş/karanlık ortamda film izliyorsanız OLED mutlak siyahlarıyla rakipsizdir.',
      relatedHash: '#araclar/karsilastir',
      relatedLabel: 'Mini LED vs OLED tablosunu gör',
    },
    {
      question: '2026 yılında 8K televizyon almaya değer mi?',
      answer:
        'Hayır. Aralık 2026 itibarıyla ulusal yayınlarda ve popüler dijital platformlarda düzenli 8K içerik yoktur; normal salon mesafesinden insan gözü 4K ile 8K farkını seçemez. 8K yerine aynı bütçeyle üst düzey bir 4K Mini LED veya 4K OLED almak çok daha iyi görüntü verir.',
    },
    {
      question: 'Oyun konsolu kullanmıyorsam 120 Hz TV almam şart mı?',
      answer:
        'Şart değildir. Günlük ulusal TV yayınları, Netflix ve YouTube için gerçek 60 Hz panel tamamen yeterlidir. Ancak sık futbol/basketbol maçı izliyorsanız veya ileride PS5/Xbox almayı düşünüyorsanız 120 Hz + HDMI 2.1 akıcılıkta belirgin fark yaratır.',
    },
    {
      question: 'Televizyon enerji etiketinde F veya G sınıfı yazıyor, çok mu elektrik yakar?',
      answer:
        'Yeni A–G TV enerji ölçeği özellikle HDR modunda çok katı olduğu için piyasadaki kaliteli büyük ekran 4K TV’lerin neredeyse tamamı E, F veya G sınıfında yer alır. Günde 4–5 saat kullanımda 55–65 inç bir TV aylık faturanıza genellikle mütevazı bir tutar ekler; kıyaslamayı etiketteki 1.000 saatlik SDR kWh rakamıyla yapın.',
      relatedHash: '#sozluk',
      relatedLabel: 'SDR / HDR kWh etiketini incele',
    },
    {
      question: 'OLED televizyonlarda ekran yanığı (burn-in) hâlâ sorun mu?',
      answer:
        '2025–2026 nesli OLED paneller piksel kaydırma, logo karartma ve otomatik panel yenileme gibi gelişmiş korumalara sahiptir; normal karışık film/dizi/oyun kullanımında risk çok düşüktür. Ancak TV’yi günde 8–10 saat sabit alt bantlı haber veya finans kanallarında açık bırakıyorsanız Mini LED daha huzurlu bir tercihtir.',
    },
    {
      question: 'Yeni TV’de Türksat uydu yayınları için ayrı uydu alıcı almam gerekir mi?',
      answer:
        'Hayır, Türkiye’de satılan güncel 4K TV’lerin neredeyse tamamında dahili DVB-S2 uydu alıcı standarttır; çanak anten kablosunu doğrudan TV’ye takıp tek kumandayla izleyebilirsiniz. Frekans değişikliklerinde kolaylık için TKGS desteği olup olmadığını sormanız faydalıdır.',
    },
    {
      question: 'Aynı boyuttaki iki 55 inç TV arasında neden iki kat fiyat farkı oluyor?',
      answer:
        'Boyut ve 4K çözünürlük aynı olsa da parlaklık (300 nit vs 1.500+ nit), yerel karartma (Mini LED/OLED vs düz LED), gerçek 120 Hz panel, HDMI 2.1 portları, işlemci upscaling kalitesi ve yansıma önleyici kaplama fiyatı doğrudan belirler.',
    },
  ],
  recommendedTools: [
    {
      toolId: 'tv-mesafe',
      title: 'TV Mesafe Hesaplayıcı',
      desc: 'Koltuk ile TV arası mesafeyi gir, ideal inç aralığını ve cm ölçülerini anında hesapla.',
      hash: '#araclar/tv-mesafe',
    },
    {
      toolId: 'sihirbaz',
      title: 'Bana Hangisi Uygun?',
      desc: 'Oda ışığı, izleme alışkanlığı ve oyun durumuna göre panel tipini belirle.',
      hash: '#araclar/sihirbaz',
    },
    {
      toolId: 'karsilastir',
      title: 'Yan Yana Karşılaştır',
      desc: '55 vs 65 inç, 60 vs 120 Hz veya Mini LED vs OLED tablolarını incele.',
      hash: '#araclar/karsilastir',
    },
  ],
};
