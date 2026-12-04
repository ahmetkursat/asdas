import type { CategoryData } from '../types/guide';

export const dishwasherData: CategoryData = {
  id: 'bulasik-makinesi',
  shortTitle: 'Bulaşık Makinesi',
  menuDescription: 'Program sayısı, 12-14 kişilik kapasite, ses (dB), kurutma ve ankastre seçimi',
  accentColor: '#0D9488',
  accentTailwindText: 'text-teal-700 dark:text-teal-400',
  accentTailwindBg: 'bg-teal-600',
  seoTitle: 'Bulaşık Makinesi Özellikleri 2026: Program Sayısı, Kapasite ve Kurutma Rehberi | ÇeyizPusula',
  seoDescription:
    'Çeyiz için bulaşık makinesi almadan önce 4 vs 8 vs 11 program, 12-14 kişilik kapasite, inverter motor, ses seviyesi ve kurutma teknolojilerini sade dille öğrenin.',
  eyebrow: 'Çeyiz Rehberi · Bulaşık Makinesi · Aralık 2026',
  h1: 'Bulaşık Makinesi Özellikleri 2026: Program Sayısı, Kapasite ve Enerji Sınıfı Ne Demek?',
  answerParagraph:
    'İki kişilik yeni bir ev için 60 cm genişliğinde, 13–14 kişilik kapasiteli, 6–8 programlı, fırçasız inverter motorlu ve A–G yeni enerji etiketinde B/C/D bandında bir makine çoğu zaman en dengeli seçimdir. Mağazada sıkça öne çıkarılan 11+ program veya Wi-Fi gibi özelliklerin büyük bölümü günlük kullanımda neredeyse hiç açılmaz; asıl konforu belirleyenler sepet esnekliği, sessizlik (42–44 dB) ve otomatik kapı açma gibi etkili kurutma çözümleridir.',
  stats: [
    {
      label: 'Standart kapasite',
      value: '13–14',
      sublabel: 'kişilik (60 cm gövde)',
    },
    {
      label: 'İdeal ses seviyesi',
      value: '42–45 dB',
      sublabel: 'açık mutfak için ≤44 dB',
    },
    {
      label: 'Su tüketimi (Eco)',
      value: '9–11 L',
      sublabel: 'tek döngüde ortalama',
    },
    {
      label: 'Verimli program sayısı',
      value: '6–8',
      sublabel: 'günlükte kullanılan çekirdek',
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
      id: 'bm-kapasite-genislik',
      name: 'Kapasite (9 / 12 / 13 / 14 Kişilik) ve 60 cm / 45 cm Gövde',
      iconKey: 'layers',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: '60 cm standarttır; 45 cm slim bazen daha pahalı olabilir',
      deltaLabel: '+ tencere rahatlığı',
      deltaType: 'positive',
      whatIsIt:
        'Bir "kişilik" ölçüsü; 1 düz tabak, 1 çukur tabak, 1 tatlı tabağı, 1 bardak, 1 fincan ve çatal-bıçak takımından oluşan standart test setidir. 60 cm tam boy makineler 12–14 kişilik, 45 cm dar (slim) makineler ise genelde 9–10 kişilik olur.',
      practicalDifference:
        'İki kişi olsanız bile akşam yemeğinden çıkan 2 tencere, 1 tava, kesme tahtası ve fırın kabı 45 cm dar makineyi anında doldurur. 60 cm makinede büyük tepsiler ve pilav tencereleri rahatça sığar.',
      numbersExplained:
        '12 kişilik ile 14 kişilik makinelerin dış kasası birebir aynıdır (yaklaşık 60×60×85 cm). Fark, 3. çatal-bıçak çekmecesi ve katlanabilir tellerle kazanılan iç yerleşimden gelir.',
      whoNeedsIt:
        'Mutfak dolabında 60 cm boşluğu olan herkes için tam boy (13–14 kişilik) şarttır. 45 cm slim yalnızca fiziksel yer darlığında seçilmelidir.',
      marketingTrap:
        '"15–16 kişilik dev kapasite" ibareleri dış ölçünün büyüdüğü anlamına gelmez; yalnızca ek sepet düzenlemesidir, tencere alanını mucizevi biçimde büyütmez.',
    },
    {
      id: 'bm-motor-ses',
      name: 'İnverter (BLDC) Motor ve Ses Seviyesi (dB)',
      iconKey: 'volume',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: 'Orta segmentte artık standartlaşmıştır',
      deltaLabel: '+ daha sessiz ve uzun ömürlü',
      deltaType: 'positive',
      whatIsIt:
        'Klasik kömürlü motorlar yerine sürtünmesiz, hızını yıkama aşamasına göre ayarlayabilen fırçasız (BLDC/inverter) motor teknolojisidir. Ses seviyesi desibel (dB) ve enerji etiketindeki A–D gürültü sınıfıyla ölçülür.',
      practicalDifference:
        'Amerikan (açık) mutfakta akşam dizi izlerken veya gece elektrik tarifesinde makineyi çalıştırdığınızda motor uğultusu yerine sadece hafif su şırıltısı duyarsınız.',
      numbersExplained:
        'Desibel logaritmik bir ölçektedir: her 3 dB artış, kulağın algıladığı ses enerjisini yaklaşık iki katına çıkarır. 40 dB kütüphane/fısıltıdan biraz yüksek, 42–44 dB sessiz sınıf, 48–50 dB açık mutfakta belirgin hissedilen sestir.',
      whoNeedsIt:
        'Açık mutfaklı evler, küçük daireler ve gece makine çalıştıran çiftler için 44 dB ve altı inverter motor çok yüksek konfor sağlar.',
      marketingTrap:
        'Etikette yazan ses değeri genellikle Eco veya en sessiz programda ölçülür; "Yoğun 70°C" programında su basıncı arttığı için ses birkaç dB daha yüksek olabilir.',
    },
    {
      id: 'bm-programlar',
      name: 'Program Sayısı ve Gerçekten Kullanılan Programlar',
      iconKey: 'sliders',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Program sayısı arttıkça seri fiyatı yükselir',
      deltaLabel: '6–8 program ideal denge',
      deltaType: 'neutral',
      whatIsIt:
        'Makinenin su sıcaklığı, süre ve basınç kombinasyonlarını içeren hazır yıkama reçeteleridir: Eco 50°C, Otomatik (45–65°C), Yoğun 70°C, Hızlı/Mini (30–58 dk), Cam/Hassas (40°C), Yarım Yük ve Buhar/Hijyen.',
      practicalDifference:
        'Günlük hayatta evlerin %90’ı yalnızca 3–4 programı döndürür: günlük bulaşık için Eco veya Otomatik, yağlı tencere için Yoğun 70°C, misafir sonrası bardaklar için Hızlı/Kısa 58 dk programı.',
      numbersExplained:
        'Eco programı düşük sıcaklıkta uzun süre (3–4 saat) bekleterek elektrikten tasarruf eder. Hızlı 30 dk programında ise kurutma aşaması genellikle atlanır ve yalnızca az kirli bardak/tabak içindir.',
      whoNeedsIt:
        'Çiftler için 6–8 programlı (Eco + Otomatik + Yoğun 70°C + 1 saatlik hızlı + Yarım Yük) bir makine tüm ihtiyaçları fazlasıyla karşılar.',
      marketingTrap:
        '11 veya 14 programlı diye satılan makinelerin çoğu aslında aynı ana programların küçük süre/sıcaklık varyasyonlarıdır. Sırf program sayısı için üst modele geçmeye değmez.',
    },
    {
      id: 'bm-enerji-su',
      name: 'Yeni A–G Enerji Sınıfı, Su Tüketimi ve Kireçli Su (Tuz/Parlatıcı)',
      iconKey: 'zap',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'A–B sınıfı fiyatları belirgin artırabilir',
      deltaLabel: '+ düşük su ve elektrik',
      deltaType: 'positive',
      whatIsIt:
        '1 Mart 2021’den beri Türkiye ve AB’de bulaşık makineleri A’dan G’ye ölçeklenir. Eski A+++ makinelerin çoğu yeni etikette C, D veya E sınıfına denk gelir. Etiket 100 Eco döngüsündeki kWh tüketimini ve tek döngüdeki su litresini gösterir.',
      practicalDifference:
        'Elde yıkama ortalama 40–60 litre su harcarken modern bir makine 9–11 litre suyla tüm bulaşığı yıkar. Türkiye’nin pek çok ilinde şebeke suyu kireçli olduğu için makinenin su yumuşatma (iyon değiştirici reçine) ayarı düzgün yapılmazsa bardaklar kısa sürede matlaşır.',
      numbersExplained:
        '100 döngüde B sınıfı (~64 kWh) ile D sınıfı (~84 kWh) arasındaki fark yılda ~200 yıkamada yaklaşık 40 kWh eder (2026 1. kademe tarifesiyle yılda ~130 TL). Yani A/B sınıfı için ödenecek yüksek fiyat farkının elektrikten geri dönmesi yıllar alabilir.',
      whoNeedsIt:
        'C veya D sınıfı çoğu çift için fiyat-performans dengesidir; A/B sınıfı uzun vadeli yüksek kullanım veya kampanya yakalandığında mantıklıdır. Su sertlik ayarı ve makine tuzu kullanımı ise Türkiye’nin hemen her şehrinde şarttır.',
      marketingTrap:
        'Satıcıların "bu eski A+++ dengi" sözüne bakmak yerine etiketteki güncel A–G harfini, 100 döngü kWh değerini ve sağ üstteki QR kodu (EPREL bilgisi) kontrol edin.',
    },
    {
      id: 'bm-kurutma',
      name: 'Kurutma Teknolojileri (Kondenzasyon, Açık Kapı, Turbo, Zeolit)',
      iconKey: 'wind',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'Otomatik kapı açma orta segmentte, Zeolit üst segmentte',
      deltaLabel: '+ kuru plastik saklama kapları',
      deltaType: 'positive',
      whatIsIt:
        'Yıkama bittikten sonra bulaşığın üzerindeki su damlacıklarını uzaklaştırma yöntemidir. Temel makineler sıcak paslanmaz gövdeyle buharı yoğunlaştırır (kondenzasyon); gelişmiş modellerde kapıyı otomatik aralayan sistem, fanlı (turbo) kurutma veya nemi emip ısıya dönüştüren doğal mineral (Zeolit) bulunur.',
      practicalDifference:
        'Klasik kondenzasyon cam ve porseleni iyi kurutur ama plastik saklama kapları ıslak kalır. Yıkama sonunda kapıyı 5–10 cm otomatik açan modeller buharı dışarı atarak belirgin biçimde daha kuru sonuç verir.',
      numbersExplained:
        'Otomatik kapı açma ekstra elektrik harcamaz (hatta kurutma ısısını düşürdüğü için tasarruf sağlar). Zeolit teknolojisi ise plastiklerde en yüksek kurutma başarısını verir ancak yalnızca üst segment modellerde bulunur.',
      whoNeedsIt:
        'Plastik saklama kabı ve biberon/matara çok kullananlar için otomatik kapı açma veya fan destekli kurutma çok faydalıdır.',
      marketingTrap:
        'Otomatik kapı açmalı makineyi ahşap kaplama veya neme hassas laminat tezgah altına kuracaksanız, tezgah altındaki buhar koruma bandının (yetkili servis tarafından) mutlaka takıldığından emin olun.',
    },
    {
      id: 'bm-sepet-cekmece',
      name: 'Üçüncü Çatal-Bıçak Çekmecesi ve Ayarlanabilir Sepet Esnekliği',
      iconKey: 'grid',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Orta segmentte sık bulunur, fiyat farkı makul',
      deltaLabel: '+ alt sepette ekstra tencere yeri',
      deltaType: 'positive',
      whatIsIt:
        'Alt sepette duran klasik kaşıklık sepeti yerine makinenin en üstüne yerleştirilen ince çekmecedir. Ayrıca üst sepetin dolu iken bile yukarı-aşağı ayarlanabilmesi ve alt sepetteki tabak tellerinin katlanabilmesidir.',
      practicalDifference:
        'Alt sepetteki kaşıklık sepeti kalktığında 2–3 büyük tabak veya bir ekstra tencere alanı açılır. Üçüncü çekmecede kepçe, spatula ve kahve fincanı gibi uzun/küçük parçalar birbirine değmeden yıkanır.',
      numbersExplained:
        'Üçüncü çekmece üst sepetten yaklaşık 4–5 cm yükseklik çalar; bu nedenle uzun ayaklı şarap/su kadehleri yıkıyorsanız üst sepetin 3 kademeli yükseklik ayarına sahip olması kritik önem taşır.',
      whoNeedsIt:
        'Geniş tencere ve tava kullanan, bulaşığı düzenli dizmeyi seven herkes için "olsa iyi" seviyesinin en değerli özelliğidir.',
      marketingTrap:
        'Kötü tasarlanmış üçüncü çekmeceler üst sepete büyük kupaların sığmasını zorlaştırır; mağazada elinizle üst sepetin en alt kademedeki yüksekliğini mutlaka kontrol edin.',
    },
    {
      id: 'bm-yerlesim-tipi',
      name: 'Solo, Yarı Ankastre ve Tam Ankastre Seçimi',
      iconKey: 'box',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Tam ankastre + mobilya kapağı ek maliyet yaratır',
      deltaLabel: 'mutfak tasarımına bağlı',
      deltaType: 'neutral',
      whatIsIt:
        'Solo makine kendi gövdesi ve kapağıyla bağımsız durur. Yarı ankastrede kontrol paneli önde görünür, alt kısma mutfak dolabı kapağı takılır. Tam ankastrede tüm ön yüz mobilya kapağıyla gizlenir, düğmeler kapak üst kenarındadır.',
      practicalDifference:
        'Kirada oturuyorsanız veya birkaç yıl içinde taşınma ihtimaliniz varsa solo makine büyük özgürlük sağlar. Kendi evinizde bütünleşik modern mutfak istiyorsanız tam ankastre çok şık durur.',
      numbersExplained:
        'Ankastre bulaşık makinesi için dolap boşluğu genellikle 60 cm genişlik, ~82–87 cm yükseklik ve en az 55–58 cm derinlik ister (modele göre değişir, montaj föyünü mağazada doğrulayın).',
      whoNeedsIt:
        'Kiracılar ve esnek yerleşim isteyenler için solo; kendi mutfağını yeni yaptıranlar için yarı veya tam ankastre.',
      marketingTrap:
        'Tam ankastre makinede ön mobilya kapağı fiyatın içinde değildir; mutfak dolabı renginde ekstra kapak yaptırmanız gerekir ve standart bir solo makineyi sonradan tam ankastreye çeviremezsiniz.',
    },
    {
      id: 'bm-aquastop-guvenlik',
      name: 'Aquastop (Su Taşma Emniyeti) ve Çocuk Kilidi',
      iconKey: 'shield',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: 'Birçok orta segment modelde bulunur',
      deltaLabel: '+ su baskınına karşı sigorta',
      deltaType: 'positive',
      whatIsIt:
        'Hortumda patlama veya makine tabanında su birikmesi olduğunda musluk ucundaki elektromekanik valfi anında kapatarak su akışını kesen güvenlik sistemidir.',
      practicalDifference:
        'Evden çıkarken veya gece uyurken makineyi çalıştırdığınızda alt komşuya su akıtma ve parkelerin şişmesi riskini çok büyük ölçüde ortadan kaldırır.',
      numbersExplained:
        'Temel "taşma emniyeti" sadece tabandaki şamandırayı içerirken gerçek çift cidarlı Aquastop hortumu musluktan itibaren tüm hattı korur.',
      whoNeedsIt:
        'Apartman dairesinde yaşayan ve gece/ev dışındayken makine çalıştıran her çift için yüksek önceliklidir.',
      marketingTrap:
        'Bazı giriş seviye modellerde yalnızca basit "su taşma sensörü" vardır, çift cidarlı hortum kilidi yoktur; satıcıya "hortum ucu valfli Aquastop var mı?" diye net sorun.',
    },
    {
      id: 'bm-yikama-kollari-sensor',
      name: 'Yıkama Kolları, Ekstra Püskürtme ve Yük/Kirlilik Sensörü',
      iconKey: 'droplets',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Orta segmentten itibaren yaygın',
      deltaLabel: '+ daha homojen temizlik',
      deltaType: 'positive',
      whatIsIt:
        'Alt ve üst pervanelerin yanı sıra köşelere ulaşan ek püskürtme kolları ile suyun bulanıklığını ölçen optik kirlilik sensörüdür.',
      practicalDifference:
        'Otomatik programda bulanıklık sensörü bulaşık az kirliyse sıcaklığı ve süreyi düşürür, yağlıysa artırır. Alt sepetteki ekstra yoğun yıkama bölgesi dibi tutmuş tencerelerde ön ovma ihtiyacını azaltır.',
      numbersExplained:
        'Optik sensör, ilk durulama suyundaki ışık geçirgenliğini ölçerek su sıcaklığını genelde 45°C ile 65°C arasında otomatik belirler.',
      whoNeedsIt:
        'Bulaşığı sudan geçirmeden (sadece kaba artığı sıyırıp) makineye atmak isteyen pratik kullanıcılar için çok işe yarar.',
      marketingTrap:
        'Abartılı isimli "360° süper jet" terimlerinin çoğu alt pervanedeki küçük bir ek döner başlıktan ibarettir; sepeti doğru dizmek her zaman fıskiye isminden daha etkilidir.',
    },
    {
      id: 'bm-gecikmeli-yer-isigi',
      name: 'Gecikmeli Başlatma ve Yer Işığı (InfoLight / TimeLight)',
      iconKey: 'clock',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Gecikmeli başlatma neredeyse standart; yer ışığı ankastrede önemli',
      deltaLabel: '+ ankastrede kalan süre takibi',
      deltaType: 'positive',
      whatIsIt:
        'Makineyi 1–24 saat sonraya programlama özelliğidir. Yer ışığı ise tam ankastre makinelerde çalışıp çalışmadığını veya kalan süreyi mutfak zeminine ışıkla yansıtır.',
      practicalDifference:
        'Tam ankastre sessiz bir makine çalışırken kapağını yanlışlıkla açıp buhar yememek için yer ışığı büyük kolaylık sağlar.',
      numbersExplained:
        'Giriş seviyesi modellerde 3-6-9 saat sabit erteleme varken orta segmentte 1–24 saat arası saatlik ayar bulunur.',
      whoNeedsIt:
        'Tam ankastre makine alanlar için yer ışığı çok faydalıdır; solo makinede zaten ön ekran olduğu için gereksizdir.',
      marketingTrap:
        'Kalan süreyi yere rakamla yansıtan projeksiyon özelliği sadece üst serilerde vardır; basit nokta ışığı da işini fazlasıyla görür.',
    },
    {
      id: 'bm-wifi',
      name: 'Wi-Fi ve Mobil Uygulama Bağlantısı (HomeWhiz, Home Connect vb.)',
      iconKey: 'wifi',
      priority: 'GEREKSIZ',
      priceImpact: '₺₺',
      priceNote: 'Genellikle orta-üst serilerde fiyat farkıyla gelir',
      deltaLabel: '− günlükte nadir kullanılır',
      deltaType: 'negative',
      whatIsIt:
        'Makineyi telefondaki uygulamadan başlatma, yıkama bittiğinde bildirim alma, ek program indirme ve arıza teşhisi yapma özelliğidir.',
      practicalDifference:
        'Bulaşığı zaten fiziksel olarak makineye dizip deterjanı elinizle koyduğunuz için, "Başlat" tuşuna da o an basmak çoğu kullanıcı için telefona girmekten daha hızlıdır.',
      numbersExplained:
        'Uygulama bildirimleri ve su sertliği/tuz uyarısı hoş bir ekstradır ancak yıkama performansına veya makine ömrüne doğrudan katkısı sıfırdır.',
      whoNeedsIt:
        'Akıllı ev otomasyonunu seven, uzaktan kontrol ve elektrik tüketim raporu görmek isteyen teknoloji meraklılarına hitap eder.',
      marketingTrap:
        'Sırf Wi-Fi var diye daha gürültülü veya sepet kalitesi düşük bir modele ekstra bütçe ayırmayın; aynı parayı daha sessiz motor veya daha iyi kurutmaya harcamak daha akıllıca olur.',
    },
  ],
  expertTips: [
    {
      title: 'Bulaşıkları sudan geçirip makineye koymayın',
      body: 'Modern deterjanlardaki enzimler kir parçacıklarına tutunarak çalışır; bulaşığı musluk altında tamamen durulamak hem yılda tonlarca su israfına yol açar hem de kirlilik sensörünü yanıltarak makinenin düşük ısıda yıkamasına neden olur. Çatal-kaşıkla kaba artıkları sıyırmak yeterlidir.',
    },
    {
      title: 'Türkiye’deki kireçli su için ilk gün su sertlik ayarı yapın',
      body: 'Ankara, Konya, İzmir, Eskişehir ve Marmara’nın pek çok ilçesinde şebeke suyu orta-yüksek sertliktedir. "Hepsi bir arada" kapsül kullansanız bile, kurulumda yetkili servisten bölgenizin kireç derecesine göre makinenin su sertlik kademesini ayarlamasını isteyin ve makine tuzu kullanın; bardaklarınız yıllarca çizilip bulutlanmaz.',
    },
    {
      title: 'İç kazan tabanı plastik mi, paslanmaz çelik mi? Mağazada bakın',
      body: 'Bazı ekonomik modellerde yan duvarlar çelik olsa da kazan tabanı polimer (plastik) olabilir. Tamamı paslanmaz çelik (inox) iç kazan hem hijyen ve koku tutmama açısından hem de kondenzasyon kurutma performansı bakımından çok daha üstündür.',
    },
  ],
  comparisons: [
    {
      id: 'bm-prog-karsilastirma',
      title: '4 Programlı vs 8 Programlı vs 11+ Programlı Bulaşık Makinesi',
      optionALabel: '4–5 Programlı (Giriş)',
      optionBLabel: '6–8 Programlı (Dengeli) / 11+ (Üst)',
      rows: [
        {
          criterion: 'Temel programlar',
          optionA: 'Eco, Yoğun 70°C, Hızlı, Günlük 65°C',
          optionB: '6–8’de ek: Otomatik sensör, Cam 40°C, Yarım Yük, Hijyen',
          diff: '+ 6–8 programda Otomatik & Cam kazanımı',
          diffTone: 'b',
        },
        {
          criterion: '11+ programdaki ekstralar',
          optionA: 'Yok',
          optionB: '11+’da: Sessiz gece, ön yıkama, makine temizleme, hızlı 20 dk',
          diff: 'Çoğu gerçekte yılda birkaç kez açılır',
          diffTone: 'neutral',
        },
        {
          criterion: 'Pratikte günlük kullanım',
          optionA: 'Az seçenek ama iş görür',
          optionB: '6–8 program tam ihtiyaç; 11+ fazlası gereksiz kalabilir',
          diff: '6–8 program en yüksek verim',
          diffTone: 'b',
        },
        {
          criterion: 'Fiyat etkisi',
          optionA: 'En ekonomik seviye',
          optionB: '6–8 orta bütçe · 11+ belirgin fiyat artışı',
          diff: '− 11+ için ödenen fark zor çıkar',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Bütçe kısıtlıysa 4–5 programlı da bulaşığı temiz yıkar; ideal denge Otomatik + Yarım Yük + Kısa 1 saat içeren 6–8 programlı modellerdir. 11+ program sayısı tek başına yükseltme sebebi olmamalıdır.',
    },
    {
      id: 'bm-12-14',
      title: '12 Kişilik vs 14 Kişilik Kapasite',
      optionALabel: '12 Kişilik',
      optionBLabel: '14 Kişilik',
      rows: [
        {
          criterion: 'Dış kasa ölçüsü',
          optionA: '60 cm genişlik (standart)',
          optionB: '60 cm genişlik (birebir aynı)',
          diff: 'Mutfakta aynı yeri kaplar',
          diffTone: 'neutral',
        },
        {
          criterion: 'Çatal-bıçak yerleşimi',
          optionA: 'Alt sepette taşınabilir kaşıklık',
          optionB: 'Genellikle en üstte 3. çekmece',
          diff: '+ alt sepette ekstra tencere alanı',
          diffTone: 'b',
        },
        {
          criterion: 'Üst sepet yüksekliği',
          optionA: 'Uzun kadehler için daha ferah',
          optionB: '3. çekmece nedeniyle biraz daha dar (ayarlanabilir olmalı)',
          diff: 'Uzun bardaklarda 12 kişilik rahat',
          diffTone: 'a',
        },
        {
          criterion: 'Misafir ağırlama',
          optionA: 'Tek seferde standart sofra',
          optionB: 'Daha düzenli ve ~%15 daha fazla parça',
          diff: '+ misafirli akşamda avantaj',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Aynı dış ölçüde daha esnek alt sepet sunan 13–14 kişilik modeller yeni evli çiftler için daha kullanışlıdır; ancak 3. çekmece varsa üst sepet yükseklik ayarının bulunduğunu mutlaka kontrol edin.',
    },
    {
      id: 'bm-60-45',
      title: '60 cm Tam Boy vs 45 cm Dar (Slim)',
      optionALabel: '60 cm Tam Boy',
      optionBLabel: '45 cm Dar (Slim)',
      rows: [
        {
          criterion: 'Kapasite',
          optionA: '12–14 kişilik',
          optionB: '9–10 kişilik',
          diff: '+ 60 cm’de ~%35–40 daha fazla hacim',
          diffTone: 'a',
        },
        {
          criterion: 'Tencere ve fırın tepsisi',
          optionA: 'Büyük tencere ve standart tepsi sığar',
          optionB: 'Geniş tava ve tepsilerde çok zorlanır',
          diff: '+ 60 cm açık ara daha rahat',
          diffTone: 'a',
        },
        {
          criterion: 'Su ve elektrik tüketimi',
          optionA: '9–11 L / döngü',
          optionB: '8,5–10 L / döngü',
          diff: 'Neredeyse aynı tüketim, daha az bulaşık',
          diffTone: 'a',
        },
        {
          criterion: 'Fiyat ve model çeşidi',
          optionA: 'En bol seçenek ve rekabetçi fiyat',
          optionB: 'Daha az model, bazen aynı veya yüksek fiyat',
          diff: '+ 60 cm fiyat-performans lideri',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Mutfak dolabında 60 cm yeriniz varsa iki kişi olsanız bile kesinlikle 60 cm alın; 45 cm yalnızca fiziksel alan zorunluluğu olan küçük mutfaklar içindir.',
    },
    {
      id: 'bm-sepet-cekmece-kars',
      title: 'Alt Kaşıklık Sepeti vs Üçüncü Çekmece',
      optionALabel: 'Alt Kaşıklık Sepeti (2 Sepet)',
      optionBLabel: 'Üçüncü Çatal-Bıçak Çekmecesi',
      rows: [
        {
          criterion: 'Dizme hızı',
          optionA: 'Çatal-kaşıkları avuçla hızlıca bırakırsınız',
          optionB: 'Tek tek sırayla dizmek gerekir (+20 sn)',
          diff: 'Hızda alt sepet pratik',
          diffTone: 'a',
        },
        {
          criterion: 'Yıkama hijyeni',
          optionA: 'Kaşıklar iç içe geçip kirli kalabilir',
          optionB: 'Her parça ayrı yuvada tam temizlenir',
          diff: '+ 3. çekmece daha temiz yıkar',
          diffTone: 'b',
        },
        {
          criterion: 'Alt sepet tencere alanı',
          optionA: 'Kaşıklık alt sepette yer kaplar',
          optionB: 'Alt sepet tamamen tencere ve tabaklara kalır',
          diff: '+ belirgin tencere avantajı',
          diffTone: 'b',
        },
        {
          criterion: 'Boşaltma konforu',
          optionA: 'Sepeti çıkarıp çekmeceye götürebilirsiniz',
          optionB: 'Grup halinde dizdiyseniz tek hamlede toplanır',
          diff: 'Alışkanlığa göre dengeli',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: Tencere-tava alanı kazanmak ve kaşıkların birbirine yapışmadan tertemiz çıkması için üçüncü çekmece çoğu çifti daha memnun eder.',
    },
    {
      id: 'bm-kurutma-kars',
      title: 'Kondenzasyon vs Otomatik Kapı Açma vs Zeolit/Isı Pompalı Kurutma',
      optionALabel: 'Klasik Kondenzasyon',
      optionBLabel: 'Otomatik Kapı / Zeolit (Üst)',
      rows: [
        {
          criterion: 'Cam ve porselen kuruluğu',
          optionA: 'İyi (bekletince damla kalmaz)',
          optionB: 'Çok iyi ve lekesiz',
          diff: '+ gelişmiş sistem daha parlak',
          diffTone: 'b',
        },
        {
          criterion: 'Plastik saklama kapları',
          optionA: 'Genellikle ıslak çıkar',
          optionB: 'Otomatik kapıda iyi, Zeolit’te neredeyse tam kuru',
          diff: '+ plastiklerde büyük fark',
          diffTone: 'b',
        },
        {
          criterion: 'Enerji tüketimi',
          optionA: 'Son durulama suyunu çok ısıtır',
          optionB: 'Daha düşük kurutma enerjisi (A–C sınıfına katkı)',
          diff: '+ enerji dostu',
          diffTone: 'b',
        },
        {
          criterion: 'Fiyat farkı',
          optionA: 'Ekonomik ve standart',
          optionB: 'Otomatik kapı makul; Zeolit/ısı pompalı üst segment',
          diff: 'Otomatik kapı en iyi fiyat/fayda',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: Dengeli bütçede "otomatik kapı açma" özelliği en mantıklı kurutma yükseltmesidir; Zeolit veya ısı pompalı kurutma bütçesi geniş ve çok plastik kullananlar için lüks konfordur.',
    },
    {
      id: 'bm-ankastre-kars',
      title: 'Yarı Ankastre vs Tam Ankastre Bulaşık Makinesi',
      optionALabel: 'Yarı Ankastre',
      optionBLabel: 'Tam Ankastre',
      rows: [
        {
          criterion: 'Mutfak görünümü',
          optionA: 'Üstteki 12–14 cm kontrol paneli dışarıdan görünür',
          optionB: 'Tüm ön yüz mutfak dolabıyla aynı kapaktır (gizli)',
          diff: '+ tam ankastrede bütünsel estetik',
          diffTone: 'b',
        },
        {
          criterion: 'Kalan süre takibi',
          optionA: 'Ekrandan her an net okunur',
          optionB: 'Kapak kapalıyken görünmez (yer ışığı gerekir)',
          diff: '+ yarı ankastrede pratik takip',
          diffTone: 'a',
        },
        {
          criterion: 'Renk uyumu riski',
          optionA: 'Panel rengi (inox/siyah/beyaz) fırınla uyumlu olmalı',
          optionB: 'Renk derdi yok, tamamen dolap kapağı görünür',
          diff: '+ tam ankastrede renk uyumu kolay',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Mutfakta kesintisiz dolap görünümü önceliğinizse yer ışıklı tam ankastre; kalan süreyi tek bakışta görmek istiyorsanız yarı ankastre seçin.',
    },
    {
      id: 'bm-eco-neden-uzun',
      title: 'Eco 50°C Programı Neden 3,5–4 Saat Sürer? (Eco vs Hızlı Program)',
      optionALabel: 'Eco 50°C (~210–240 dk)',
      optionBLabel: 'Hızlı / 1 Saatlik (~58–65 dk)',
      rows: [
        {
          criterion: 'Elektrik harcaması',
          optionA: 'En düşük (~0,65–0,85 kWh / yıkama)',
          optionB: 'Daha yüksek (~1,1–1,4 kWh / yıkama)',
          diff: '+ Eco %30–40 daha az elektrik',
          diffTone: 'a',
        },
        {
          criterion: 'Nasıl temizler?',
          optionA: 'Suyu az ısıtır, uzun ıslatma ve enzim süresiyle çözer',
          optionB: 'Suyu hızla 60–65°C’ye çıkarıp yüksek basınçla yıkar',
          diff: 'Isıtma en çok elektrik yakan aşamadır',
          diffTone: 'a',
        },
        {
          criterion: 'Su tüketimi',
          optionA: '9–11 litre',
          optionB: '11–14 litre',
          diff: '+ Eco daha az su harcar',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: "Uzun sürdüğü için çok elektrik yakar" düşüncesi tamamen yanlıştır. Suyu kaynatmadan sabırla yıkayan Eco programı gece veya iş çıkışı çalıştırıldığında en ekonomik ve bulaşığı koruyan seçenektir.',
    },
  ],
  budgetNote:
    'Aralık 2026 itibarıyla beyaz eşya fiyatları kampanya, kur ve çeyiz paketi indirimlerine göre hızla değişmektedir. Tek rakam yerine donanım kademesine göre bütçe planlayın ve mağazada güncel fiyat + garanti süresini doğrulayın.',
  budgetTiers: [
    {
      tier: 'Ekonomik',
      audience: 'İlk kurulumda bütçeyi koruyan, temel işlevi arayan çiftler',
      expect: '60 cm tam boy, 12–13 kişilik, 4–6 program, D–E enerji sınıfı, paslanmaz çelik iç kazan, ~46–48 dB ses.',
      skip: 'Wi-Fi, Zeolit kurutma, 10+ program, yere süre projeksiyonu.',
      typicalTrap: 'Plastik tabanlı kazan veya su taşma emniyeti zayıf çok ucuz seri almak; 45 cm dar makineyi ucuz sanıp tercih etmek.',
    },
    {
      tier: 'Dengeli',
      audience: 'Çoğu yeni evli çift için en ideal fiyat-konfor noktası',
      expect: '13–14 kişilik, 6–8 program (Otomatik + Yarım Yük + 1 saatlik hızlı), inverter motor, 42–44 dB, C–D enerji, 3. çekmece, otomatik kapı açma, Aquastop.',
      skip: 'Zeolit mineral kurutma, 12+ program, dokunmatik renkli ekran.',
      typicalTrap: 'Sadece Wi-Fi ve ekstra program sayısı için aynı kasanın üst koduna %20–30 fazla ödemek.',
    },
    {
      tier: 'Üst Segment',
      audience: 'Açık mutfaklı, çok sık kullanan ve uzun ömür/konfor arayanlar',
      expect: 'A veya B enerji sınıfı, 38–42 dB ekstra sessiz çalışma, Zeolit veya gelişmiş fanlı kurutma, iç LED aydınlatma, güçlü sepet rayları, gelişmiş su sensörleri.',
      skip: 'Marka içi sadece dış kaplama rengi yüzünden ciddi fark istenen özel tasarım serileri.',
      typicalTrap: 'A sınıfı etiketiyle elektrikten yılda birkaç bin lira tasarruf edeceğini sanmak (gerçek tasarruf yılda birkaç yüz TL bandındadır; üst segment asıl olarak sessizlik, sepet kalitesi ve kurutma için alınır).',
    },
  ],
  techTransitions: [
    {
      id: 'bm-t1',
      iconKey: 'cpu',
      from: 'Kömürlü standart motor',
      to: 'Fırçasız İnverter (BLDC) motor',
      whyItMatters: 'Sürtünme ve titreşimi azaltarak sesi 48 dB bandından 42 dB seviyelerine indirir ve motor ömrünü uzatır.',
    },
    {
      id: 'bm-t2',
      iconKey: 'wind',
      from: 'Yalnızca sıcak gövde kurutma',
      to: 'Otomatik kapı açma / Zeolit kurutma',
      whyItMatters: 'Yıkama sonunda nemi içeride hapsetmez; özellikle plastik kaplarda damla kalma sorununu büyük ölçüde çözer.',
    },
    {
      id: 'bm-t3',
      iconKey: 'tag',
      from: 'Eski A+++ etiketi',
      to: 'Yeni A–G etiketi (100 Eco döngüsü)',
      whyItMatters: 'Eskiden hemen her makine A+++ görünürken artık C/D/B ayrımı ve akustik gürültü sınıfı şeffaf biçimde karşılaştırılabiliyor.',
    },
    {
      id: 'bm-t4',
      iconKey: 'droplets',
      from: 'Sabit süreli tek sıcaklık yıkama',
      to: 'Optik kirlilik ve yük sensörlü Otomatik program',
      whyItMatters: 'Suyun bulanıklığına göre sıcaklık ve süreyi kendi belirleyerek gereksiz enerji ve su harcamasını önler.',
    },
  ],
  marketingTraps: [
    {
      title: '11–14 Programlı "Süper Donanımlı" Etiketi',
      reason: 'Pratikte çoğu kullanıcı Eco, Otomatik, Yoğun ve 1 Saatlik programların dışına çıkmaz; ekstra programların çoğu aynı döngülerin ufak türevleridir.',
    },
    {
      title: '"Eski A+++ Dengi" Satıcı Söylemi',
      reason: 'Eski sistem 2021’de kalktı. Kıyaslamayı daima yeni A–G etiketindeki 100 döngü kWh değeri ve litre/döngü rakamı üzerinden yapın.',
    },
    {
      title: 'Wi-Fi / Yapay Zekâlı Bulaşık Makinesi Farkı',
      reason: 'Deterjanı koyup kapağı zaten elinizle kapattığınız için telefondan başlatma günlük rutinde nadiren fark yaratır.',
    },
    {
      title: 'Hızlı 15–30 Dakika Programıyla Her Şeyi Yıkama Vaadi',
      reason: 'Bu programlar kurutma yapmaz ve düşük basınçlıdır; yalnızca hafif kirli kahvaltı tabağı ve bardaklar için uygundur, kurumuş yağlı tencereyi çıkarmaz.',
    },
    {
      title: 'Abartılı Fıskiye ve "Ekstra Hijyen Buharı" İsimleri',
      reason: '70°C yoğun yıkama zaten yüksek hijyen sağlar; özel pazarlama isimlerine yüksek fiyat farkı ödemeden önce standart sıcaklık değerine bakın.',
    },
    {
      title: 'İnox Görünümlü Boyalı Kapak',
      reason: 'Gerçek parmak izi tutmayan paslanmaz çelik ile inox görünümlü boyalı sac farklıdır; boyalı yüzey çizilmeye daha hassastır, mağazada malzeme bilgisini sorun.',
    },
  ],
  profiles: [
    {
      profile: '1–2 Kişilik Yeni Evli Çift',
      summary: 'Bulaşık 2 günde bir birikir; Yarım Yük ve iyi kurutma hayat kurtarır.',
      focusSpecs: ['60 cm / 13–14 kişilik', '6–8 program (Yarım Yük + Eco)', '42–44 dB ses', 'Otomatik kapı açma'],
    },
    {
      profile: 'Çocuklu / Bebekli Aile',
      summary: 'Günde en az 1–2 kez çalışır; hijyen, dayanıklı sepet ve 3. çekmece kritik olur.',
      focusSpecs: ['14 kişilik + 3. çekmece', 'Yoğun 70°C / Hijyen opsiyonu', 'Çocuk kilidi + Aquastop', 'B–C enerji sınıfı'],
    },
    {
      profile: 'Küçük Daire / Açık Mutfak',
      summary: 'Televizyon izlerken makine sesi duyulmamalıdır.',
      focusSpecs: ['≤42–44 dB inverter motor', 'Gece/Sessiz opsiyonu', 'Mutfak yeri 60 cm değilse 45 cm slim', 'Tam ankastre veya sade ön yüz'],
    },
    {
      profile: 'Geniş Mutfak / Sık Misafir',
      summary: 'Büyük tepsi, tencere ve çok sayıda kadeh tek seferde yıkanmalıdır.',
      focusSpecs: ['14 kişilik + katlanabilir teller', '3 kademeli üst sepet ayarı', '1 saatlik hızlı program', 'Güçlü püskürtme kolları'],
    },
    {
      profile: 'Bütçe Odaklı Çeyiz',
      summary: 'Lüks eklentilerden vazgeçip temel mekanik sağlamlığa odaklanın.',
      focusSpecs: ['60 cm solo', 'Paslanmaz çelik iç taban', '5–6 program (D sınıfı yeterli)', 'Yaygın yetkili servis ağı'],
    },
    {
      profile: 'Uzun Yıllık Kullanım',
      summary: '10+ yıl sorunsuz çalışma için yedek parça ve servis erişimi ön plandadır.',
      focusSpecs: ['BLDC inverter motor (10 yıl motor garantisi sorulmalı)', 'Çift cidarlı Aquastop', 'Çelik iç kazan', 'Türkiye’de yaygın servis ve ulaşılabilir sepet yedek parçası'],
    },
  ],
  preBuyChecklist: [
    {
      title: 'Ölçü ve Yerleşim',
      items: [
        'Tezgah altı boşluk genişliği (min. 60,5 cm), yüksekliği (genelde 82–85 cm) ve derinliğini (hortum payıyla ~60 cm) ölçün.',
        'Solo makine tezgah altına girecekse üst tablasının sökülebilir olup olmadığını mağazada doğrulayın.',
        'Tam ankastre alıyorsanız mutfak mobilyacısından makine kapağı ölçüsünü ve süpürgelik kesim payını teyit edin.',
      ],
    },
    {
      title: 'Altyapı ve Tesisat',
      items: [
        'Makinenin yanında soğuk su musluğu (3/4" dişli), gider bağlantısı ve topraklı priz hazır olmalıdır.',
        'Uzatma kablosu veya üçlü prizle bulaşık makinesi çalıştırmayın.',
        'Bölgenizdeki şebeke suyu kireç derecesini öğrenin ve ilk kurulumda tuz ayarını yaptırın.',
      ],
    },
    {
      title: 'Garanti ve Servis',
      items: [
        'Çeyiz için erken alıyorsanız "fatura tarihinden değil, kurulum tarihinden itibaren garanti başlatma" (bekletme) şartlarını yazılı öğrenin.',
        'Resmi garanti süresini (Türkiye’de yasal asgari 2 yıl, pek çok markada 3 yıl) ve motor garantisi koşullarını kontrol edin.',
        'İlçenizde yetkili servisin bulunup bulunmadığını kontrol edin.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'İki kişiyiz diyerek 45 cm dar makine almak',
      detail: 'Tencere, tava ve misafir bulaşığı 45 cm makineye sığmaz; yeriniz 60 cm’ye uygunsa tam boy almak neredeyse her zaman daha doğrudur.',
    },
    {
      title: 'Sırf program sayısı yüksek diye bütçeyi şişirmek',
      detail: '11 programlı giriş sepetli makine yerine 6–8 programlı, daha sessiz ve 3. çekmeceli model almak günlük hayatta çok daha fazla memnun eder.',
    },
    {
      title: 'Açık mutfakta ses (dB) değerine bakmamak',
      detail: '48–50 dB bir makine salon-mutfak birleşik evlerde akşam saatlerinde ciddi gürültü yaratır.',
    },
    {
      title: 'Tuz ve parlatıcı kullanmamak',
      detail: 'Türkiye’nin kireçli sularında sadece kapsüle güvenmek birkaç ayda bardakların geri dönülmez şekilde matlaşmasına (korozyon) yol açar.',
    },
    {
      title: 'Çeyiz alımında kutuyu servis gelmeden açmak',
      detail: 'Yetkili servis dışında açılan veya kurulan ürünlerde taşıma hasarı tespiti ve garanti başlangıcında sorun yaşanabilir.',
    },
  ],
  faqs: [
    {
      question: 'Bulaşık makinesinde 4 programlı ile 11 programlı arasındaki fark nedir?',
      answer:
        '4 programlı makineler yalnızca temel Eco, Yoğun, Günlük ve Hızlı yıkamayı sunar; 6–8 programlı modellerde kirlilik sensörlü Otomatik program, Hassas Cam ve Yarım Yük eklenir. 11+ programlılarda ise çoğu kullanıcının yılda birkaç kez açtığı niş alt programlar yer alır; çoğu çift için 6–8 program en akılcı dengedir.',
      relatedHash: '#araclar/sihirbaz',
      relatedLabel: 'Bana Hangisi Uygun sihirbazını dene',
    },
    {
      question: 'Yeni enerji etiketinde D veya E sınıfı bulaşık makinesi kötü müdür?',
      answer:
        'Hayır, Mart 2021’de ölçek sıfırlandığı için eski A++ ve A+++ makinelerin büyük bölümü yeni A–G etiketinde D ve E sınıfına geriledi. Günlük 1 yıkamada C ile D sınıfı arasındaki yıllık elektrik farkı oldukça düşüktür; C veya D sınıfı bütçe dostu ve verimli bir tercihtir.',
      relatedHash: '#sozluk',
      relatedLabel: 'A–G Enerji Etiketi terimini incele',
    },
    {
      question: 'İki kişilik bir çift için 12 kişilik mi 14 kişilik mi daha mantıklı?',
      answer:
        'İkisinin de dış ölçüsü 60 cm’dir ve mutfakta aynı yeri kaplar. 14 kişilik modeller genellikle en üstte 3. çatal-bıçak çekmecesi sunduğu için alt sepette tencere ve tavalara daha fazla alan bırakır; bu nedenle 13–14 kişilik tercih etmek daha avantajlıdır.',
    },
    {
      question: 'Eco programı 3,5–4 saat sürüyor, daha çok elektrik yakmaz mı?',
      answer:
        'Tam tersi: bulaşık makinesinde elektriğin büyük bölümü suyu ısıtmaya gider. Eco programı suyu daha düşük sıcaklıkta tutup deterjan enzimlerine uzun zaman vererek hem elektrikten (%30’a kadar) hem de sudan en yüksek tasarrufu sağlar.',
    },
    {
      question: 'Açık (Amerikan) mutfak için kaç dB bulaşık makinesi almalıyım?',
      answer:
        'Salona açılan mutfaklarda 44 dB ve altı (ideal olarak 40–43 dB) inverter motorlu bir model seçmelisiniz. 48 dB ve üzeri makineler sessiz akşam saatlerinde televizyon sesini bastıracak kadar duyulabilir.',
    },
    {
      question: 'Otomatik kapı açma özelliği mutfak tezgahına zarar verir mi?',
      answer:
        'Makine kapağı yıkamanın en sonunda, iç sıcaklık bir miktar düştüğünde açılır; yine de ahşap veya sunta/MDF tezgah altının şişmemesi için kurulumda metal/folyo buhar koruma bandının takılması şarttır. Yetkili servisten bu bandı mutlaka isteyin.',
      relatedHash: '#ankastre-set',
      relatedLabel: 'Ankastre ölçü ve kurulum rehberine git',
    },
    {
      question: 'Çeyiz için bulaşık makinesini düğünden 6 ay önce alırsam garantisi ne zaman başlar?',
      answer:
        'Türkiye’de beyaz eşya markalarının çoğunda yetkili servis kurulumu şartıyla garanti kurulum tarihinde başlar; ancak faturadan sonra bekleme süresi (örneğin 3–6 ay veya 1 yıl) markaya göre değişir. Satın almadan önce bayiden bu süreyi yazılı veya müşteri hizmetlerinden teyit alın.',
      relatedHash: '#liste',
      relatedLabel: 'Çeyiz kontrol listesini aç',
    },
  ],
  recommendedTools: [
    {
      toolId: 'sihirbaz',
      title: 'Bana Hangisi Uygun?',
      desc: 'Mutfak yapına ve alışkanlıklarına göre ideal bulaşık makinesi özellik listesini çıkar.',
      hash: '#araclar/sihirbaz',
    },
    {
      toolId: 'karsilastir',
      title: 'Yan Yana Karşılaştır',
      desc: '4 vs 8 program, 60 vs 45 cm veya otomatik kapı vs Zeolit seçeneklerini kıyasla.',
      hash: '#araclar/karsilastir',
    },
    {
      toolId: 'butce',
      title: 'Çeyiz Bütçe Planlayıcı',
      desc: 'Bulaşık makinesinin toplam çeyiz bütçesindeki payını canlı hesapla.',
      hash: '#araclar/butce',
    },
  ],
};
