import type { CategoryData } from '../types/guide';

export const refrigeratorData: CategoryData = {
  id: 'buzdolabi',
  shortTitle: 'Buzdolabı',
  menuDescription: 'No Frost & Dual Cooling, net litre, iklim sınıfı (SN-T), inverter kompresör ve ses',
  accentColor: '#0284C7',
  accentTailwindText: 'text-sky-700 dark:text-sky-400',
  accentTailwindBg: 'bg-sky-600',
  seoTitle: 'Buzdolabı Seçim Rehberi 2026: No Frost, Net Litre, İklim Sınıfı ve Enerji | ÇeyizPusula',
  seoDescription:
    'Çeyiz için buzdolabı seçerken No Frost vs Full No Frost, 450-600 L hacim, kombi vs gardırop, inverter kompresör ve Türkiye yaz sıcakları için iklim sınıfı rehberi.',
  eyebrow: 'Çeyiz Rehberi · Buzdolabı · Aralık 2026',
  h1: 'Buzdolabı Özellikleri 2026: No Frost, Net Litre ve İklim Sınıfı Nasıl Seçilir?',
  answerParagraph:
    'Türkiye’de iki kişilik yeni bir ev için 450–550 litre net hacimli, alttan donduruculu (kombi) veya klasik üstten donduruculu, Full No Frost, inverter kompresörlü ve SN–T iklim sınıflı bir buzdolabı en sorunsuz başlangıçtır. Buzdolabı yılın 365 günü 24 saat fişte kaldığı için enerji sınıfı (yıllık kWh) ve yaz sıcağına dayanıklılık (SN–T), kapı üstü su sebili veya Wi-Fi ekran gibi eklentilerden çok daha kritiktir.',
  stats: [
    {
      label: 'Çiftler için net hacim',
      value: '450–550 L',
      sublabel: 'brüt değil net etiket hacmi',
    },
    {
      label: 'Türkiye iklim sınıfı',
      value: 'SN–T',
      sublabel: '+10°C ile +43°C arası çalışma',
    },
    {
      label: 'İdeal ses seviyesi',
      value: '35–39 dB',
      sublabel: '24 saat çalışan cihaz için',
    },
    {
      label: 'Enerji etiketi',
      value: 'A–G',
      sublabel: 'yıllık kWh olarak gösterilir',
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
      id: 'bz-sogutma-sistemi',
      name: 'Soğutma Sistemi (Statik, Low Frost, No Frost, Dual Cooling)',
      iconKey: 'snowflake',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'No Frost standart; Dual Cooling orta-üst segmentte',
      deltaLabel: '+ karlanma ve buz çözme yok',
      deltaType: 'positive',
      whatIsIt:
        'Statik dolaplarda arka duvarda karlanma olur ve yılda 1–2 kez buz çözdürmek gerekir. Low Frost bu karlanmayı azaltır ama bitirmez. No Frost (ve Full No Frost) soğuk kuru havayı fanla dolaştırarak hem dondurucu hem soğutucuda buzlanmayı tamamen önler. Dual Cooling (Çift Soğutma) ise soğutucu ve dondurucuya iki ayrı hava devresi verir.',
      practicalDifference:
        'No Frost sayesinde dondurucu çekmeceleri buz tutmaz, et ve sebze poşetleri birbirine yapışmaz. Dual Cooling varsa dondurucudaki yemek kokusu soğutucudaki pastaya veya süte geçmez ve soğutucu bölme nemini daha iyi korur.',
      numbersExplained:
        'Tek devreli No Frost dolaplarda hava dondurucudan geçtiği için soğutucu bölmede nem %30–40’lara inebilir; Dual Cooling’de soğutucu nemi %60–70 bandında kalarak yeşilliklerin solmasını yavaşlatır.',
      whoNeedsIt:
        'Günümüz evlerinde Full No Frost artık temel beklentidir. Taze sebze-meyve tüketimi yüksek olanlar için Dual Cooling önemli bir artıdır.',
      marketingTrap:
        'Bazı ucuz modellerde yalnızca "dondurucu No Frost, soğutucu statik" hibrit yapı olabilir; mağazada etiket ve katalogda "Full No Frost" olduğunu doğrulayın.',
    },
    {
      id: 'bz-hacim-litre',
      name: 'Brüt ve Net Hacim (Litre) ile Mutfak Nişine Uyum',
      iconKey: 'maximize',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: '70 cm ve 84 cm genişlik fiyatları yukarı taşır',
      deltaLabel: '+ tencere ve kavanoz sığdırma',
      deltaType: 'positive',
      whatIsIt:
        'Brüt hacim, dolabın içindeki raflar ve hava kanalları çıkarılmış teorik boşluktur. Net hacim (enerji etiketinde yazan gerçek değer) ise gıdaları fiilen koyabileceğiniz kullanılabilir litredir.',
      practicalDifference:
        'Yeni AB/TR enerji etiketinde artık sadece NET litre yazmak zorunludur. İki kişi için 450–520 L net hacim geniş tencere ve haftalık pazar alışverişini rahatça alır; sık kışlık hazırlık veya çocuk planı varsa 550–600 L daha ferah olur.',
      numbersExplained:
        'Standart buzdolabı genişlikleri 60 cm, 70 cm (en yaygın), 76–84 cm (geniş XL) ve 90+ cm (gardırop) şeklindedir. Niş içine sıfır oturtulmamalı, yanlardan 2–3 cm ve üstten/arkadan hava sirkülasyonu payı bırakılmalıdır.',
      whoNeedsIt:
        'Satın almadan önce mutfaktaki dolap boşluğunu, kapı geçişlerini ve asansör/merdiven dönüşünü ölçmek herkes için şarttır.',
      marketingTrap:
        'Eski ilanlarda "630 litre" diye yazılan bir dolabın yeni enerji etiketindeki net hacmi 540–560 litre çıkabilir; kıyaslamayı daima yeni enerji etiketindeki net litre üzerinden yapın.',
    },
    {
      id: 'bz-iklim-sinifi',
      name: 'İklim Sınıfı (SN, N, ST, T) ve Türkiye Yaz Sıcakları',
      iconKey: 'sun',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: 'Çoğu güncel model SN–T destekler ama kontrol edilmelidir',
      deltaLabel: '+ 43°C yaz sıcağında güvenli soğutma',
      deltaType: 'positive',
      whatIsIt:
        'Buzdolabının ortam sıcaklığı kaç dereceye çıktığında soğutma performansını kaybetmeden çalışabileceğini gösteren uluslararası standarttır.',
      practicalDifference:
        'Akdeniz, Ege, Güneydoğu veya yazın çok ısınan güneş alan mutfaklarda sadece N (max 32°C) sınıflı bir dolap kompresörü durmadan çalıştırır, hem faturayı şişirir hem de süt/yoğurt çabuk bozulur.',
      numbersExplained:
        'SN: +10°C – +32°C · N: +16°C – +32°C · ST: +16°C – +38°C · T: +16°C – +43°C. Etikette "SN–T" yazıyorsa dolap +10°C’den +43°C’ye kadar tüm aralığı kapsar.',
      whoNeedsIt:
        'Türkiye’de iklim koşulları gereği özellikle yazları sıcak geçen bölgelerde SN–T veya en azından ST–T sınıfı şarttır.',
      marketingTrap:
        'Avrupa’nın kuzey ülkeleri için üretilmiş bazı ithal/ankastre modeller yalnızca SN–N (+32°C) sınıflı olabilir; etiket üzerindeki iklim sınıfı harflerini mağazada mutlaka okuyun.',
    },
    {
      id: 'bz-tip',
      name: 'Buzdolabı Tipi (Kombi, Üstten Dondurucu, Gardırop, French Door, Ankastre)',
      iconKey: 'layout',
      priority: 'SART',
      priceImpact: '₺₺₺',
      priceNote: 'Gardırop ve French Door belirgin fiyat artışı getirir',
      deltaLabel: 'ergonomi ve mutfak genişliği',
      deltaType: 'neutral',
      whatIsIt:
        'Alttan donduruculu (Kombi) dolapta her gün açtığınız sebzelik ve kahvaltılık göz hizasındadır. Üstten donduruculu klasik model genellikle daha geniştir. Gardırop (Side by Side) iki dikey kapılıdır; French Door ise üstte çift kapılı geniş soğutucu, altta geniş dondurucu çekmecesi sunar.',
      practicalDifference:
        'Günde 15 kez soğutucuyu, 1–2 kez dondurucuyu açarsınız. Alttan donduruculu kombide eğilmeden kahvaltılığa ulaşırsınız. Gardırop tipte ise bölmeler dikey olarak ikiye bölündüğü için geniş tepsi koymak bazen zorlaşır.',
      numbersExplained:
        'Standart kombi 70 cm genişlikte ~480–560 L net hacim verirken, 60 cm tam ankastre bir dolap dış mobilya payı nedeniyle yalnızca ~250–300 L net hacimde kalır.',
      whoNeedsIt:
        'Ergonomi arayan çiftler için alttan donduruculu kombi; geniş aile ve büyük mutfak için French Door; çok bütçe odaklı ve geniş raf isteyenler için üstten donduruculu tip idealdir.',
      marketingTrap:
        'Tam ankastre buzdolapları çok şık görünür ancak 260–300 litrelik hacimleri Türk mutfak alışkanlıklarında 2 kişi için bile kısa sürede dar gelebilir.',
    },
    {
      id: 'bz-kompresor-enerji',
      name: 'İnverter Kompresör, Enerji Sınıfı (A–G) ve Yıllık kWh',
      iconKey: 'zap',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'A–C sınıfları daha pahalı ama 24 saat çalıştığı için anlamlıdır',
      deltaLabel: '+ 24 saat kesintisiz tasarruf ve sessizlik',
      deltaType: 'positive',
      whatIsIt:
        'Klasik kompresörler ya tam güç çalışır ya tamamen durur. İnverter kompresör ise devrini ihtiyaca göre kademesiz ayarlar, sıcaklığı sabit tutar ve daha sessiz çalışır.',
      practicalDifference:
        'Buzdolabı 10–15 yıl boyunca hiç kapanmadan elektrik çeker. Türkiye’de 2026 EPDK kademeli tarifesi ve 2027’de 3.000 kWh’e inen SKTT sınırı nedeniyle yıllık kWh farkı doğrudan faturanıza yansır.',
      numbersExplained:
        'Aynı hacimde E sınıfı bir dolap yılda ~320 kWh, C sınıfı ~210 kWh, A/B sınıfı ~150–180 kWh yakabilir. Yıllık 120 kWh fark, 2. kademe (~4,86 TL/kWh) tarifede yılda ~580 TL tasarruf sağlar.',
      whoNeedsIt:
        'İnverter kompresör her bütçede şarttır. Enerji sınıfında C–D bandı dengeli, B–C bandı uzun ömürlü ve ekonomik bir yatırımdır.',
      marketingTrap:
        '"10 yıl kompresör garantisi" yalnızca kompresör parçasını kapsar; çoğu zaman işçilik, gaz dolumu ve servis ücreti ana garanti sonrasında kullanıcıya yansır.',
    },
    {
      id: 'bz-tazelik-sifir-derece',
      name: 'Sıfır Derece (0°C / Chiller) Bölmesi ve Nem Kontrollü Sebzelik',
      iconKey: 'leaf',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Orta segment çoğu kombi modelde mevcut',
      deltaLabel: '+ kahvaltılık ve yeşillik ömrü uzar',
      deltaType: 'positive',
      whatIsIt:
        '0°C bölmesi et, balık ve kahvaltılık peynir/şarküteriyi dondurmadan 0–2°C civarında saklar. Nem kontrollü sebzelik ise sürgülü kapak veya özel contayla meyve-sebzenin su kaybını engeller.',
      practicalDifference:
        'Haftada bir alışveriş yapan çalışan çiftler için marul, maydanoz ve çileğin 3 gün yerine 7–10 gün diri kalması gıda israfını azaltır.',
      numbersExplained:
        'Standart soğutucu rafı +4°C civarındayken kahvaltılık çekmecesi 0°C ila +2°C arasında tutularak et ve balığın tazelik süresini yaklaşık 2 katına çıkarabilir.',
      whoNeedsIt:
        'Haftalık toplu alışveriş yapan, taze sebze ve et/kahvaltılık tüketen her ev için çok faydalıdır.',
      marketingTrap:
        'Mavi/yeşil/gün ışığı döngülü vitamin lambaları hoş bir destektir ancak temel tazeliği sağlayan asıl faktör stabil sıcaklık (inverter + Dual Cooling) ve kapalı nem contasıdır.',
    },
    {
      id: 'bz-ses-dondurma-kesinti',
      name: 'Ses Seviyesi (dB), Dondurma Kapasitesi ve Elektrik Kesintisi Süresi',
      iconKey: 'battery',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'İyi yalıtımlı orta-üst serilerde daha güçlü',
      deltaLabel: '+ elektrik kesintisinde gıda güvenliği',
      deltaType: 'positive',
      whatIsIt:
        'Dondurma kapasitesi, derin dondurucunun 24 saatte kaç kg taze gıdayı tam dondurabileceğini; saklama süresi ise elektrik kesildiğinde kapı açılmazsa sıcaklığın güvenli sınırda kaç saat kalacağını gösterir.',
      practicalDifference:
        'Kurban bayramı veya kışlık hazırlıkta yüksek dondurma kapasitesi gıdaların kristalleşmeden hızlı donmasını sağlar. Elektrik kesintisinde uzun saklama süresi buzluğun çözülmesini önler.',
      numbersExplained:
        'Ses için 35–39 dB (B–C akustik sınıf) idealdir; 42+ dB açık mutfakta gece fark edilir. Dondurma kapasitesi ortalama 6–12 kg/24 saat, elektrik kesintisi koruma süresi genellikle 10–18 saat aralığındadır (modele göre etikette doğrulayın).',
      whoNeedsIt:
        'Açık mutfaklı evler için ≤38 dB; elektrik kesintisi sık yaşanan veya dondurucuyu yoğun kullanan evler için yüksek saklama süresi önemlidir.',
      marketingTrap:
        'Saklama süresi "kapı hiç açılmadığı" varsayımıyla ölçülür; elektrik kesildiğinde kontrol etmek için kapağı her açışınızda bu süre hızla düşer.',
    },
    {
      id: 'bz-kapi-yonu-kaplama',
      name: 'Kapı Yönü Değiştirme, Kaplama (İnox / Cam / Beyaz) ve Raf Düzeni',
      iconKey: 'sliders',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Siyah cam ve gerçek anti-parmak izi inox fiyatı artırır',
      deltaLabel: '+ dar mutfakta çarpma riski sıfırlanır',
      deltaType: 'positive',
      whatIsIt:
        'Kapı menteşelerinin sağdan sola alınabilmesi, dış yüzeyin parmak izi bırakmayan fırçalanmış çelik, temperli cam veya klasik beyaz olmasıdır.',
      practicalDifference:
        'Buzdolabı duvar dibine gelecekse kapının duvara çarpıp 90 dereceden fazla açılmaması sebzelik çekmecesinin dışarı çıkmasını engeller. "Sıfır açılım" menteşe ve kapı yönü değişimi taşınmalarda çok değerlidir.',
      numbersExplained:
        'Temperli cam kapılar mıknatıs tutmaz ama silmesi çok kolaydır ve göçük yapmaz; klasik inox hafif darbede ezilebilir.',
      whoNeedsIt:
        'Taşınma ihtimali olan kiracılar ve dar mutfaklı çiftler için kapı yönü değiştirilebilirlik mutlaka sorulmalıdır.',
      marketingTrap:
        'Siyah cam ve parlak yüzeyler showroom spot ışığında çok çekici görünür ama evde her dokunuşta parmak izi ve toz gösterir.',
    },
    {
      id: 'bz-dispenser-wifi',
      name: 'Su/Buz Dispenseri, Tatil Modu, Kapı Alarmı ve Wi-Fi',
      iconKey: 'wifi',
      priority: 'GEREKSIZ',
      priceImpact: '₺₺₺',
      priceNote: 'Su/buz pınarlı modellerde fiyat farkı yüksektir',
      deltaLabel: '− kapı rafı hacminden çalar',
      deltaType: 'negative',
      whatIsIt:
        'Kapı dışından soğuk su veya buz veren pınar, uzun yoklukta sadece dondurucuyu çalıştıran tatil modu, kapı açık kalınca öten alarm ve telefondan sıcaklık ayarıdır.',
      practicalDifference:
        'Kapı açık alarmı ve tatil modu pratik ve genelde ücretsiz standart özelliklerdir. Su/buz dispenseri ise kapı içi şişe rafı alanını daraltır, düzenli temizlik ister ve arıza noktası oluşturur.',
      numbersExplained:
        'Buz makinesi ve su tankı net kullanım hacminden yaklaşık 15–30 litre çalabilir; şebeke bağlantılı modellerde ise 6 ayda bir değişen su filtresi ek maliyet getirir.',
      whoNeedsIt:
        'Kapı alarmı herkes için yararlıdır; su/buz dispenseri ve Wi-Fi ise yalnızca geniş bütçeli ve buz tüketimi çok yüksek evler için düşünülmelidir.',
      marketingTrap:
        'Kapı üstündeki büyük dokunmatik tablet ekranlar birkaç yıl içinde yazılım desteği bitince yavaşlayabilir; dolabın soğutma kalitesine hiçbir katkısı yoktur.',
    },
  ],
  expertTips: [
    {
      title: 'Asansör, bina kapısı ve mutfak kapısını mutlaka ölçün',
      body: '70 cm ve 84 cm genişliğindeki büyük buzdolapları kutusuyla birlikte çoğu apartman dairesinin mutfak kapısından geçmez. Kapı kasasının içten içe genişliğini ölçmeden XL veya gardırop model almayın.',
    },
    {
      title: 'Buzdolabını fırın veya kalorifer peteğinin hemen yanına koymayın',
      body: 'Sıcaklık kaynağına bitişik duran buzdolabının kompresörü çok daha sık devreye girer, elektrik tüketimi %15–20 artabilir ve kompresör ömrü kısalır. Zorunluysa araya ısı yalıtımlı dolap paneli veya en az 5–10 cm hava boşluğu bırakın.',
    },
    {
      title: 'Kurulum sonrası fişe hemen takmayın',
      body: 'Taşıma sırasında yatay veya eğik taşınan buzdolabında kompresör yağı soğutma borularına kaçabilir. Yetkili servisin belirttiği süre boyunca (genellikle 4–6 saat dik bekletme) fişe takmadan beklemek kompresör sağlığı için çok önemlidir.',
    },
  ],
  comparisons: [
    {
      id: 'bz-statik-nofrost',
      title: 'Statik vs No Frost vs Full No Frost (+ Dual Cooling)',
      optionALabel: 'Statik / Low Frost',
      optionBLabel: 'Full No Frost / Dual Cooling',
      rows: [
        {
          criterion: 'Buzlanma ve çözme zahmeti',
          optionA: 'Yılda 1–2 kez dolabı boşaltıp buz çözdürmek gerekir',
          optionB: 'Hiç buzlanma olmaz, bakım gerektirmez',
          diff: '+ No Frost büyük konfor',
          diffTone: 'b',
        },
        {
          criterion: 'Koku karışması ve gıda kuruluğu',
          optionA: 'Doğal nemli soğutma, koku transferi az',
          optionB: 'Tek fanlıda hafif kuruma; Dual Cooling’de sıfır koku transferi',
          diff: '+ Dual Cooling en dengeli',
          diffTone: 'b',
        },
        {
          criterion: 'Aynı dış ölçüde iç hacim',
          optionA: 'Hava kanalı olmadığı için biraz daha geniş',
          optionB: 'Fan ve kanal sistemi birkaç litre alan alır',
          diff: 'Statikte ufak hacim avantajı',
          diffTone: 'a',
        },
        {
          criterion: 'Ses seviyesi',
          optionA: 'Fan sesi yok, daha sessiz olabilir',
          optionB: 'İnverter fanlı modellerde 36–39 dB (çok makul)',
          diff: 'Güncel No Frost’larda fark azaldı',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: 2026’da çeyiz için ana buzdolabında Full No Frost kesin standarttır; bütçeniz elveriyorsa sebzeleri kurutmayan ve kokuları karıştırmayan Dual Cooling tercih edin.',
    },
    {
      id: 'bz-hacim-kars',
      title: '450 L vs 550 L vs 600+ L Net Hacim (Hangi Hane İçin?)',
      optionALabel: '450–500 L Net (70 cm)',
      optionBLabel: '550–620+ L Net (75–84 cm)',
      rows: [
        {
          criterion: 'Uygun hane büyüklüğü',
          optionA: '1–2 kişilik çiftler ve küçük mutfaklar',
          optionB: '3–5 kişilik aile, çocuk planı veya bol kışlık hazırlık',
          diff: 'Gelecek 10 yılı düşünerek seçin',
          diffTone: 'neutral',
        },
        {
          criterion: 'Mutfak niş uyumu',
          optionA: 'Standart 70–75 cm nişlerin tamamına uyar',
          optionB: '80–90 cm geniş niş ve geniş mutfak kapısı ister',
          diff: '+ 450–500 L neredeyse her eve uyar',
          diffTone: 'a',
        },
        {
          criterion: 'Elektrik tüketimi',
          optionA: 'Daha az iç hacim soğuttuğu için düşük kWh',
          optionB: 'Aynı enerji sınıfında ~%15–25 daha fazla kWh',
          diff: 'Boş çalışan dev dolap israftır',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Mutfak nişiniz 75 cm’nin altındaysa 450–520 L net hacim yeni evli çiftlere fazlasıyla yeter; nişiniz 85+ cm ve uzun yıllar aynı evde kalacaksanız 550–600 L uzun vadede çok rahat ettirir.',
    },
    {
      id: 'bz-tip-kars',
      title: 'Alttan Donduruculu (Kombi) vs Gardırop (Side by Side) vs French Door',
      optionALabel: 'Alttan Donduruculu Kombi',
      optionBLabel: 'Gardırop / French Door',
      rows: [
        {
          criterion: 'Genişlik ihtiyacı',
          optionA: '60–75 cm (standart mutfak dostu)',
          optionB: '84–92 cm (geniş mutfak gerekir)',
          diff: '+ Kombi her daireye girer',
          diffTone: 'a',
        },
        {
          criterion: 'Geniş tepsi ve tencere sığdırma',
          optionA: 'Tek parça geniş raflarla rahat',
          optionB: 'Gardıropta dar raflar zorlar; French Door en ferahıdır',
          diff: 'Gardırop raf darlığına dikkat',
          diffTone: 'neutral',
        },
        {
          criterion: 'Fiyat-performans',
          optionA: 'En ulaşılabilir ve en bol model seçeneği',
          optionB: 'Üst segment bütçe gerektirir',
          diff: '+ Kombi en verimli seçim',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Çoğu Türk mutfağı için alttan donduruculu kombi en ergonomik ve bütçe dostu çözümdür. Geniş mutfakta büyük dolap arıyorsanız dar raflı gardırop yerine French Door daha kullanışlıdır.',
    },
    {
      id: 'bz-inverter-standart',
      title: 'İnverter Kompresör vs Standart Aç-Kapa Kompresör',
      optionALabel: 'Standart (On/Off) Kompresör',
      optionBLabel: 'İnverter Kompresör',
      rows: [
        {
          criterion: 'Çalışma mantığı',
          optionA: 'Tam güç çalışır, durur, tekrar kalkış yapar',
          optionB: 'Devri ihtiyaca göre yumuşak artırıp azaltır',
          diff: '+ daha az aşınma ve darbe',
          diffTone: 'b',
        },
        {
          criterion: 'Ses ve titreşim',
          optionA: 'Kalkış anlarında belirgin uğultu ve tık sesi',
          optionB: 'Düşük, sabit ve yumuşak çalışma (35–39 dB)',
          diff: '+ açık mutfakta belirgin fark',
          diffTone: 'b',
        },
        {
          criterion: 'Örnek yıllık elektrik farkı',
          optionA: '~350–400 kWh/yıl (eski tip örnek)',
          optionB: '~220–280 kWh/yıl (benzer hacim)',
          diff: '+ yılda ~100–130 kWh (~350–600 TL/yıl) tasarruf',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Buzdolabı 24 saat çalışan tek ana beyaz eşyadır; inverter kompresör hem fatura hem sessizlik hem de gıdaların sıcaklık dalgalanmasından korunması için artık vazgeçilmezdir.',
    },
    {
      id: 'bz-dual-cooling',
      title: 'Tek Devreli No Frost vs Dual Cooling (Çift Soğutma)',
      optionALabel: 'Tek Devreli No Frost',
      optionBLabel: 'Dual Cooling / Twin Cooling',
      rows: [
        {
          criterion: 'Hava dolaşımı',
          optionA: 'Dondurucu ve soğutucu aynı havayı paylaşır',
          optionB: 'İki bölmenin bağımsız soğutma devresi vardır',
          diff: '+ kokular birbirine karışmaz',
          diffTone: 'b',
        },
        {
          criterion: 'Sebze-meyve nemi',
          optionA: 'Kuru hava nedeniyle açık gıdalar hızlı kurur',
          optionB: 'Soğutucuda daha yüksek nem korunur',
          diff: '+ yeşillikler daha uzun taze kalır',
          diffTone: 'b',
        },
        {
          criterion: 'Maliyet',
          optionA: 'Daha ekonomik',
          optionB: 'Orta-üst segment fiyat farkı',
          diff: 'Bütçe varsa değer',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: Yemeklerinizi zaten kapalı saklama kaplarında tutuyorsanız tek devreli No Frost da iş görür; taze sebze-meyve ve sıfır koku transferi önceliğinizse Dual Cooling farkını her hafta hissedersiniz.',
    },
    {
      id: 'bz-ankastre-solo',
      title: 'Ankastre Buzdolabı vs Solo Buzdolabı',
      optionALabel: 'Tam Ankastre Buzdolabı',
      optionBLabel: 'Solo (Bağımsız) Buzdolabı',
      rows: [
        {
          criterion: 'Kullanılabilir net hacim',
          optionA: 'Genellikle 250–310 L (60 cm dolap içi)',
          optionB: '450–620+ L (70–84 cm)',
          diff: '+ Solo neredeyse 2 kat hacim sunar',
          diffTone: 'b',
        },
        {
          criterion: 'Estetik görünüm',
          optionA: 'Mutfak dolaplarıyla tamamen gizli, kesintisiz tasarım',
          optionB: 'Dolap boşluğunda bağımsız görünür',
          diff: '+ Ankastre tasarımda şık',
          diffTone: 'a',
        },
        {
          criterion: 'Fiyat / Litre verimi',
          optionA: 'Aynı paraya çok daha küçük hacim + mobilya maliyeti',
          optionB: 'Litre başına çok daha ekonomik',
          diff: '+ Solo bütçe dostu',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Evde sık yemek pişiren bir çift için 60 cm tek ankastre buzdolabı kısa sürede küçük kalır; tasarım zorunluluğu yoksa solo buzdolabı çok daha pratiktir.',
    },
  ],
  budgetNote:
    'Buzdolabında fiyat farkını en çok net litre, Dual Cooling ve A/B/C enerji sınıfı belirler. Aralık 2026 itibarıyla güncel mağaza fiyatlarını ve çeyiz paket kampanyalarını mutlaka karşılaştırın.',
  budgetTiers: [
    {
      tier: 'Ekonomik',
      audience: 'Temel ihtiyaçlarını sorunsuz karşılamak isteyen, bütçe odaklı çiftler',
      expect: '400–480 L net hacim, Full No Frost, inverter kompresör, E enerji sınıfı, SN–T iklim sınıfı, beyaz veya standart inox gövde.',
      skip: 'Dual Cooling, su sebili, Wi-Fi, cam kapı, A–B enerji sınıfı.',
      typicalTrap: 'Eski teknoloji statik/Low Frost dolap almak veya "brüt 500 L" yazan ama neti 390 L olan dar modele kanmak.',
    },
    {
      tier: 'Dengeli',
      audience: 'Çoğu yeni evli çift için en uzun ömürlü ve verimli orta nokta',
      expect: '480–550 L net hacim, alttan donduruculu kombi, Full No Frost + Dual Cooling, C–D enerji sınıfı, 36–39 dB, 0°C kahvaltılık çekmecesi, nem kontrollü sebzelik, kapı yönü değişimi.',
      skip: 'Kapı üstü buz makinesi, tablet ekran, Wi-Fi.',
      typicalTrap: 'Sadece dış renk için enerji sınıfı daha düşük ve Dual Cooling’siz modele fazla ödeme yapmak.',
    },
    {
      tier: 'Üst Segment',
      audience: 'Geniş mutfaklı, yüksek tazelik ve düşük tüketim arayan kullanıcılar',
      expect: '550–650 L net hacim (geniş kombi veya French Door), A–C enerji sınıfı, çift bağımsız soğutma, metal arka soğutma plakası, ≤36 dB ses, gelişmiş nem/tazelik bölmeleri.',
      skip: 'İç hacmi daraltan karmaşık ekranlı kapı oyuncakları.',
      typicalTrap: 'Mutfak nişini ve daire kapısını ölçmeden 84–91 cm dev dolap sipariş etmek.',
    },
  ],
  techTransitions: [
    {
      id: 'bz-t1',
      iconKey: 'snowflake',
      from: 'Statik / Karlanan dondurucu',
      to: 'Full No Frost + Dual Cooling',
      whyItMatters: 'Buz çözdürme zahmetini bitirir, iki bölmenin kokusunu ayırır ve yeşilliklerin kurumasını önler.',
    },
    {
      id: 'bz-t2',
      iconKey: 'cpu',
      from: 'Aç-kapa (On/Off) kompresör',
      to: 'Değişken devirli İnverter kompresör',
      whyItMatters: 'Geceleri rahatsız eden kalkış uğultusunu yok eder, sıcaklığı sabit tutar ve yıllık elektrik faturasını düşürür.',
    },
    {
      id: 'bz-t3',
      iconKey: 'layout',
      from: 'Üstten donduruculu klasik düzen',
      to: 'Alttan donduruculu Kombi ergonomisi',
      whyItMatters: 'Günde onlarca kez kullanılan soğutucu raflarını ve sebzeliği eğilmeden göz hizasına getirir.',
    },
    {
      id: 'bz-t4',
      iconKey: 'tag',
      from: 'Brüt litre + A+++ pazarlaması',
      to: 'Net litre + A–G şeffaf enerji etiketi',
      whyItMatters: 'Gerçek kullanılabilir hacmi ve yıllık kWh tüketimini doğrudan kıyaslayabilmenizi sağlar.',
    },
  ],
  marketingTraps: [
    {
      title: 'Brüt Litre ile Net Litreyi Karıştırmak',
      reason: 'Katalogda büyük görünen brüt litre raf ve kanalları da sayar; daima enerji etiketindeki NET toplam hacme bakın.',
    },
    {
      title: 'Kapı Üstü Su Pınarı ve Buz Makinesi Cazibesi',
      reason: 'İç raf alanını daraltır, kireçli sularda düzenli temizlik/filtre ister ve arıza riskini artırır.',
    },
    {
      title: '"Süper Vitamin Işığı" İçin Temel Soğutmadan Ödün Vermek',
      reason: 'Özel LED renkleri hoş bir artıdır ama gıdayı asıl taze tutan şey stabil soğutma ve iyi contalı sebzeliktir.',
    },
    {
      title: 'Wi-Fi ve Kapı İçi Ekran',
      reason: 'Buzdolabının sıcaklığını mevsim geçişleri dışında neredeyse hiç değiştirmezsiniz; kapıdaki ekran için bütçe ayırmak çoğu çiftte atıl kalır.',
    },
    {
      title: '"10 Yıl Motor Garantisi = 10 Yıl Tam Garanti" Sanmak',
      reason: 'Yalnızca kompresör parçasını kapsar; kart, sensör, kapı contası ve 3. yıldan sonraki servis işçiliği kapsam dışı kalabilir.',
    },
    {
      title: 'Tam Ankastre 260 L Dolabı "İki Kişiye Yeter" Diye Almak',
      reason: 'Tencere, kahvaltılık, içecek ve dondurucu stoğu eklenince 260–280 L net hacim kısa sürede yetersiz gelir.',
    },
  ],
  profiles: [
    {
      profile: '1–2 Kişilik Çift',
      summary: 'Abartılı dev kasa yerine verimli, sessiz ve ergonomik bir kombi idealdir.',
      focusSpecs: ['450–530 L net hacim', 'Alttan dondurucu (Kombi)', 'Full No Frost + 0°C bölme', 'C–D enerji, SN–T iklim'],
    },
    {
      profile: 'Çocuklu / Büyüyen Aile',
      summary: 'Ek gıda, taze meyve ve dondurucu stoğu için geniş hacim gerekir.',
      focusSpecs: ['550–620 L net hacim', 'Dual Cooling', 'Yüksek dondurma kapasitesi (kg/24s)', 'B–C enerji sınıfı'],
    },
    {
      profile: 'Küçük Daire / Dar Mutfak',
      summary: 'Kapı açılma açısı ve sessizlik her şeyden önemlidir.',
      focusSpecs: ['60 veya 70 cm genişlik', 'Kapı yönü değiştirilebilir', 'Sıfır açılım menteşe', '≤38 dB ses seviyesi'],
    },
    {
      profile: 'Geniş Mutfak / Yemek Tutkunu',
      summary: 'Büyük fırın tepsileri ve bol taze malzeme rahatça sığmalıdır.',
      focusSpecs: ['76–90 cm genişlik (XL Kombi veya French Door)', 'Geniş tek parça soğutucu rafları', 'Dual Cooling + nem kontrollü sebzelik', 'Metal soğutma arka duvar'],
    },
    {
      profile: 'Bütçe Odaklı Çeyiz',
      summary: 'Ekran ve su pınarını eleyip güvenilir No Frost + inverter alın.',
      focusSpecs: ['450–500 L net hacim', 'Üstten donduruculu veya sade kombi', 'D–E enerji + SN–T iklim', 'Yaygın servis ağı'],
    },
    {
      profile: 'Uzun Yıllık Kullanım',
      summary: '10–15 yıl boyunca faturası düşük ve tamir edilebilir model seçin.',
      focusSpecs: ['B–C enerji sınıfı', 'İnverter kompresör', 'Mekanik olarak sade (dispenser/ekransız)', 'Kolay bulunabilen conta ve raf yedek parçası'],
    },
  ],
  preBuyChecklist: [
    {
      title: 'Ölçü ve Taşıma Güzergâhı',
      items: [
        'Mutfaktaki buzdolabı nişinin genişlik, yükseklik ve derinliğini (+5 cm hava boşluğu dahil) ölçün.',
        'Bina giriş kapısı, asansör içi ve mutfak kapısı geçiş genişliğini kontrol edin.',
        'Kapının açılacağı yönde duvar, tezgah veya radyatör olup olmadığını kontrol edin.',
      ],
    },
    {
      title: 'Altyapı ve Etiket Kontrolü',
      items: [
        'Enerji etiketinde NET toplam litre, yıllık kWh, ses (dB) ve iklim sınıfını (SN–T) doğrulayın.',
        'Buzdolabı için ayrı topraklı priz olduğundan emin olun; fırın/kalorifer yanına sıfır koymayın.',
        'Elektrik dalgalanması sık olan bölgedeyseniz akım korumalı priz düşünün.',
      ],
    },
    {
      title: 'Garanti ve Teslimat',
      items: [
        'Kapı yönü değişimi gerekiyorsa kurulum sırasında ücretsiz mi ücretli mi yapıldığını baştan sorun.',
        'Teslimatta yan saclarda ve kapakta ezik/çizik kontrolü yapıp servis kurulumunu bekleyin.',
        'Çeyiz bekletme (garanti erteleme) süresini yazılı olarak teyit edin.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'Mutfak nişini sıfıra sıfır dolduran dolap almak',
      detail: 'Yanlarda ve üstte hava boşluğu kalmazsa dolap ısısını atamaz, motor zorlanır ve elektrik tüketimi artar.',
    },
    {
      title: 'Brüt hacme aldanıp küçük dolap almak',
      detail: 'Eski alışkanlıkla brüt litreye bakan çiftler eve geldiğinde iç rafların beklediklerinden dar olduğunu fark eder.',
    },
    {
      title: 'Kapı açılma yönünü ve duvar payını unutmak',
      detail: 'Duvara yaslı taraftan açılan kapı 90 dereceyi geçemezse sebzelik çekmecesi yerinden hiç çıkmaz.',
    },
    {
      title: 'Gardırop tipin her zaman daha kullanışlı olduğunu sanmak',
      detail: 'İki dikey dar bölmeli gardırop dolaplara geniş tepsi veya büyük tencere koymak zor olabilir.',
    },
    {
      title: 'Taşıma sonrası dolabı hemen fişe takmak',
      detail: 'Kompresör yağı çökmeden çalıştırılan dolaplarda uzun vadede soğutma arızası riski artar.',
    },
  ],
  faqs: [
    {
      question: 'İki kişilik yeni evli çift için kaç litre buzdolabı yeterlidir?',
      answer:
        'Enerji etiketindeki NET hacim olarak 450–550 litre aralığı iki kişilik bir ev için hem günlük alışverişte hem misafir ağırlamada oldukça rahattır. Uzun vadede çocuk planı ve geniş mutfak nişiniz varsa 550–600 litre de değerlendirilebilir.',
      relatedHash: '#araclar/sihirbaz',
      relatedLabel: 'Bana Hangisi Uygun sihirbazını aç',
    },
    {
      question: 'Üstten donduruculu mu alttan donduruculu (kombi) buzdolabı mı daha iyi?',
      answer:
        'Günlük hayatta soğutucu bölümü dondurucudan çok daha sık açtığınız için alttan donduruculu kombi modeller bel sağlığı ve erişim açısından çok daha ergonomiktir. Üstten donduruculular ise aynı genişlikte biraz daha uygun fiyatlı ve geniş raf alanı sunabilir.',
    },
    {
      question: 'Dual Cooling (Çift Soğutma) gerçekten gerekli mi?',
      answer:
        'Tek devreli No Frost dolaplarda hava dondurucu ile soğutucu arasında dolaştığı için yemek kokuları karışabilir ve sebzeler daha çabuk kuruyabilir. Dual Cooling bu iki devreyi ayırarak tazeliği uzatır; bütçe dengeli segmentteyse kesinlikle tercih edilmesi önerilir.',
    },
    {
      question: 'Buzdolabında iklim sınıfı (SN–T) neden önemli?',
      answer:
        'SN–T etiketi dolabın +10°C ile +43°C arasındaki ortam sıcaklıklarında soğutma kaybı olmadan çalışabileceğini gösterir. Türkiye’nin yaz aylarında 35–42°C’yi gören mutfaklarında yalnızca N (+32°C) sınıflı bir dolap zorlanır ve yüksek elektrik yakar.',
      relatedHash: '#sozluk',
      relatedLabel: 'İklim Sınıfı terimini incele',
    },
    {
      question: 'Yeni enerji etiketinde E sınıfı buzdolabı çok mu elektrik yakar?',
      answer:
        'Mart 2021 ölçek yenilemesi sonrası piyasadaki pek çok No Frost dolap D ve E sınıfındadır; yani E sınıfı eski F/G gibi kötü bir cihaz değildir. Ancak buzdolabı 24 saat çalıştığı için C veya D sınıfı ile E sınıfı arasında yıllık 80–130 kWh fark oluşabilir; bütçeniz elveriyorsa C–D sınıfı uzun vadede avantaj sağlar.',
    },
    {
      question: 'Buzdolabım 40 dB ses çıkarıyor, bu normal mi?',
      answer:
        '35–39 dB sessiz, 40–41 dB normal sınırda kabul edilir. Özellikle açık (Amerikan) mutfağınız varsa 35–38 dB aralığında inverter kompresörlü modelleri seçmek akşam sessizliğinde belirgin konfor sağlar.',
    },
    {
      question: 'Gardırop tipi buzdolabı mı French Door mu almalıyım?',
      answer:
        'Gardırop (Side by Side) modellerde sağ-sol bölmeler dar olduğu için büyük tepsi ve tencereler sığmayabilir. French Door modellerde üstteki tüm genişlik tek parça soğutucu rafı olarak kullanıldığı için Türk mutfağına çok daha uygundur; ancak ikisi için de en az 85–95 cm mutfak boşluğu gerekir.',
    },
  ],
  recommendedTools: [
    {
      toolId: 'sihirbaz',
      title: 'Bana Hangisi Uygun?',
      desc: 'Mutfak nişine ve alışveriş alışkanlığına göre ideal hacim ve soğutma tipini bul.',
      hash: '#araclar/sihirbaz',
    },
    {
      toolId: 'karsilastir',
      title: 'Yan Yana Karşılaştır',
      desc: 'Kombi vs Gardırop veya Dual Cooling vs standart No Frost farklarını gör.',
      hash: '#araclar/karsilastir',
    },
    {
      toolId: 'butce',
      title: 'Çeyiz Bütçe Planlayıcı',
      desc: 'Buzdolabı bütçesini diğer beyaz eşyalarla birlikte dengeli planla.',
      hash: '#araclar/butce',
    },
  ],
};
