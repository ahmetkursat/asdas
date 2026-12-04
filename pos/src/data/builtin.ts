import type { CategoryData } from '../types/guide';

export const builtinData: CategoryData = {
  id: 'ankastre-set',
  shortTitle: 'Ankastre Set',
  menuDescription: 'Ocak (gazlı/indüksiyon), fırın (turbo/temizlik), davlumbaz (m³/h) ve niş ölçüleri',
  accentColor: '#B45309',
  accentTailwindText: 'text-amber-700 dark:text-amber-400',
  accentTailwindBg: 'bg-amber-600',
  seoTitle: 'Ankastre Set Rehberi 2026: Ocak, Fırın, Davlumbaz ve Standart Niş Ölçüleri | ÇeyizPusula',
  seoDescription:
    'Ankastre fırın, ocak ve davlumbaz seçiminde gazlı vs indüksiyon, katalitik vs pirolitik temizlik, emiş gücü ve Türkiye standart ankastre niş ölçüleri rehberi.',
  eyebrow: 'Çeyiz Rehberi · Ankastre Set · Aralık 2026',
  h1: 'Ankastre Set Özellikleri 2026: Ocak, Fırın, Davlumbaz Seçimi ve Niş Ölçüleri',
  answerParagraph:
    'Ankastre set alırken önce tasarımı değil, mutfağınızdaki dolap boşluğu (fırın için ~56×59×55 cm, ocak tezgah kesimi için 56×49 cm), doğalgaz/elektrik hattı ve baca çıkışını doğrulayın. Çoğu ev için gaz emniyetli döküm ızgaralı 60 cm ocak (veya elektrik hattı uygunsa indüksiyon), 65–72 L turbo fanlı ve kolay temizlenen fırın ile bacalı bağlantıda 500–650 m³/h emişli sessiz bir davlumbaz en dengeli üçlüdür.',
  stats: [
    {
      label: 'Fırın dolap nişi',
      value: '56×59 cm',
      sublabel: 'derinlik en az 55 cm',
    },
    {
      label: 'Ocak tezgah kesimi',
      value: '56×49 cm',
      sublabel: '60 cm (ve çoğu 65 cm) ocak',
    },
    {
      label: 'Davlumbaz mesafesi',
      value: '≥65 cm',
      sublabel: 'gazlı ocak (indüksiyon 50–60)',
    },
    {
      label: 'Fırın enerji etiketi',
      value: 'A+++–D',
      sublabel: 'henüz A–G’ye geçmedi (2026)',
    },
    {
      label: 'İncelenen özellik',
      value: '0',
      sublabel: 'ocak + fırın + davlumbaz',
      isDynamicCount: 'features',
    },
  ],
  features: [
    {
      id: 'an-ocak-tipi',
      name: 'Ocak Tipi: Gazlı (Doğalgaz/LPG), Vitroseramik ve İndüksiyon',
      subGroup: 'Ocak',
      iconKey: 'flame',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Gazlı ekonomik; indüksiyon orta-üst + tencere uyumu ister',
      deltaLabel: 'hız, güvenlik ve altyapı seçimi',
      deltaType: 'neutral',
      whatIsIt:
        'Gazlı ocak açık alevle ısınır (Türkiye’de doğalgaz veya tüp/LPG dönüşümlü). Vitroseramik cam altındaki rezistansla yüzeyi kızdırır. İndüksiyon ise manyetik alanla doğrudan tencerenin tabanını ısıtır; tencere kalkınca cam hızla soğur.',
      practicalDifference:
        'İndüksiyon 1 litre suyu gazlıdan yaklaşık 2 kat hızlı kaynatır, cam yüzey yanık yemek tutmadığı için 10 saniyede silinir ve açık alev/gaz kaçağı riski yoktur. Ancak eski alüminyum, bakır veya mıknatıs tutmayan çelik tencereler indüksiyonda çalışmaz.',
      numbersExplained:
        '4 gözlü tam güç bir indüksiyon ocak 7–7,4 kW’a kadar çekebilir; bu da genellikle 32 Amper sigorta ve 4–6 mm² ayrı hat (veya 16A sınırlı güç yönetimli model) gerektirir. Gazlı ocakta brülör güçleri ~1 kW (küçük) ile 3,5–4 kW (wok) arasındadır.',
      whoNeedsIt:
        'Doğalgazlı standart mutfak ve geleneksel pişirme sevenler için gazlı; yeni tesisatlı, hızlı pişirme ve kolay temizlik isteyen modern mutfaklar için indüksiyon. (Not: İndüksiyon ocaklarda manyetik alan nedeniyle kalp pili kullananların doktor ve üretici kılavuzuna danışması gerekir.)',
      marketingTrap:
        'Vitroseramik elektrikli ocakları "indüksiyon gibi" diye satanlara dikkat edin: vitroseramik yavaş ısınır, çok elektrik yakar ve camı uzun süre çok sıcak kaldığı için el yakma riski taşır.',
    },
    {
      id: 'an-ocak-guvenlik-yuzey',
      name: 'Gaz Emniyet Ventili, Döküm Izgara, Wok Gözü ve Yüzey (Cam / Emaye / İnox)',
      subGroup: 'Ocak',
      iconKey: 'shield',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: 'Gaz emniyeti yasal standarttır; döküm ızgara ufak fark yaratır',
      deltaLabel: '+ güvenlik ve sağlam tencere dengesi',
      deltaType: 'positive',
      whatIsIt:
        'Gaz emniyeti (termokupl), yemek taşıp alevi söndürdüğünde gazı birkaç saniyede otomatik keser. Döküm ızgara, ince sac ızgaraya göre ağır tencereleri kaydırmadan taşır. Wok gözü çift/üçlü halkalı yüksek alev verir.',
      practicalDifference:
        'Döküm ızgara tencereyi sabit tutar ama ağırdır; parça parça olması lavaboda yıkamayı kolaylaştırır. Siyah cam yüzey çok şıktır ama leke gösterir ve sert darbe/aşırı ısı şokuna karşı dikkatli kullanım ister; emaye/inox darbelere daha dayanıklıdır.',
      numbersExplained:
        'Standart 60 cm ocakta 4 göz bulunur; tezgahınız genişse 65 cm (aynı 56×49 kesime oturabilen modeller var) veya 75 cm (5 gözlü, daha geniş kesim ister) tencerelerin birbirine değmesini önler.',
      whoNeedsIt:
        'Gazlı ocak alan herkes için gaz emniyeti ve düğmeden otomatik ateşleme şarttır; döküm ızgara da çok önerilir.',
      marketingTrap:
        'Yandan düğmeli 60 cm ocaklarda büyük tencere kenardaki plastik düğmelere çok yaklaşabilir; önden düğmeli veya metal düğmeli yerleşimi mağazada kontrol edin.',
    },
    {
      id: 'an-induksiyon-ozellikleri',
      name: 'İndüksiyonda Booster, Esnek Bölge (FlexZone) ve Elektrik Altyapısı',
      subGroup: 'Ocak',
      iconKey: 'zap',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'FlexZone üst segmentte fiyatı belirgin artırır',
      deltaLabel: '+ kaynatma hızı ve büyük ızgara tavası',
      deltaType: 'positive',
      whatIsIt:
        'Booster, seçili gözün gücünü geçici olarak maksimuma çıkarıp suyu çok hızlı kaynatır. Esnek bölge (FlexZone/Bridge) iki gözü birleştirerek dikdörtgen döküm ızgara veya büyük balık tavası kullanmanızı sağlar.',
      practicalDifference:
        'Booster makarna suyu veya çaydanlık kaynatırken büyük zaman kazandırır. Elektrik hattınız eski bir binadaysa "Güç Yönetimi" (Power Management) özelliği olan bir indüksiyon ocak sigorta attırmadan 16A/20A hatta sınırlanabilir.',
      numbersExplained:
        'Tencerenizin indüksiyona uygunluğunu anlamak için tabanına basit bir buzdolabı mıknatısı tutun: mıknatıs güçlü tutunuyorsa uyumludur.',
      whoNeedsIt:
        'İndüksiyon seçen herkes için Booster ve Güç Yönetimi çok faydalı; esnek bölge ise büyük dikdörtgen tava kullananlar için güzel bir artıdır.',
      marketingTrap:
        'Her indüksiyon ocak normal fişle prize takılmaz; pek çoğu klemens bağlantısı ve elektrikçi tarafından ayrı hat çekilmesi gerektirir. Almadan önce mutfak elektrik sigortanızı kontrol ettirin.',
    },
    {
      id: 'an-firin-fonksiyon',
      name: 'Fırın Hacmi (65–77 L) ve Pişirme Fonksiyonları (Statik, Turbo, Grill, Buhar, AirFry)',
      subGroup: 'Fırın',
      iconKey: 'flame',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Gerçek buharlı ve AirFry destekli modellerde fiyat artar',
      deltaLabel: '+ homojen kabaran börek ve kek',
      deltaType: 'positive',
      whatIsIt:
        'Statik pişirme yalnızca alt-üst rezistansla sakin ısı verir. Gerçek Turbo (3D sıcak hava) ise arka duvardaki halka rezistans ve fanla ısıyı tüm raflara eşit dağıtır. Buhar desteği hamurun dışını çıtır, içini yumuşak yapar.',
      practicalDifference:
        'Aynı anda 2 tepsi kurabiye veya börek pişirirken gerçek halka rezistanslı turbo fan olmazsa üst tepsi yanar, alt tepsi çiğ kalır. Çiftler için 65–72 litre iç hacim neredeyse her tepsi için yeterlidir.',
      numbersExplained:
        'Ankastre fırınlar 2026 itibarıyla hâlâ A+++ – D enerji ölçeğindedir (piyasadaki çoğu modern fırın A veya A+ sınıfıdır). 70 L civarı standart 60’lık nişe tam oturur.',
      whoNeedsIt:
        'Alt-üst statik + gerçek turbo fan + ızgara (grill) her evde şarttır. Buhar destekli pişirme ekmek/hamur işi sevenler için harika bir artıdır.',
      marketingTrap:
        'Fırınlarda "AirFry özelliği" çoğu zaman yüksek hızlı turbo fan + delikli bir tepsiden ibarettir; tezgah üstü küçük hazneli bir airfryer kadar hızlı ısınmaz.',
    },
    {
      id: 'an-firin-temizlik',
      name: 'Fırın Temizlik Sistemleri (Buharlı, Katalitik, Pirolitik)',
      subGroup: 'Fırın',
      iconKey: 'sparkles',
      priority: 'OLSA_IYI',
      priceImpact: '₺₺',
      priceNote: 'Buharlı standart; pirolitik üst segmentte belirgin pahalı',
      deltaLabel: '+ yağ kazıma zahmetini azaltır',
      deltaType: 'positive',
      whatIsIt:
        'Buharlı (hidrolitik) temizlik tabana konan suyu ısıtarak yağları yumuşatır, sonra bezle silersiniz. Katalitik paneller gözenekli yapısıyla 200°C civarında yağı emer. Pirolitik temizlik ise kapağı kilitleyip fırını ~480–500°C’ye çıkararak tüm yağı ince küle çevirir.',
      practicalDifference:
        'Pirolitik en zahmetsiz ve kusursuz temizliği sunar ama temizlik sırasında yüksek elektrik harcar, hafif koku/ısı yayar ve 4 camlı soğuk kapı gerektirdiği için pahalıdır. Çoğu ev için sökülebilir iç cam + buharlı yumuşatma + arka katalitik panel çok iyi dengedir.',
      numbersExplained:
        'Bir pirolitik döngü 2–3 saat sürer ve yaklaşık 3–4 kWh elektrik tüketebilir; yılda yalnızca birkaç kez yapıldığı için toplam faturası düşüktür ama ilk alım maliyeti yüksektir.',
      whoNeedsIt:
        'Fırında sık yağlı et/tavuk pişirenler için katalitik veya pirolitik çok konforludur; haftada 1–2 kez kullananlar için buharlı temizlik ve sökülebilir cam kapak yeterlidir.',
      marketingTrap:
        'Katalitik paneller sonsuz ömürlü değildir ve asla ağır kimyasal fırın yağı çözücü sıkılmamalıdır; aşındırıcı sprey katalitik kaplamayı bozar.',
    },
    {
      id: 'an-firin-ergonomi',
      name: 'Teleskopik Ray, Soğuk Kapı (3 Cam), Yumuşak Kapanma ve Sıcaklık Probu',
      subGroup: 'Fırın',
      iconKey: 'layers',
      priority: 'OLSA_IYI',
      priceImpact: '₺',
      priceNote: 'Teleskopik ray ve 3 camlı kapak orta segmentte yaygın',
      deltaLabel: '+ el yanmadan güvenli tepsi kontrolü',
      deltaType: 'positive',
      whatIsIt:
        'Teleskopik ray tepsiyi çekmece gibi dışarı kaydırır, tepsi devrilmez. 3 camlı kapı dış yüzeyin aşırı ısınmasını önler. Et/sıcaklık probu ise etin iç derecesini ölçüp hedef ısıda fırını durdurur.',
      practicalDifference:
        'Ağır güveç veya sıcak borcamı kontrol ederken teleskopik ray ellerinizi fırın içine sokmadan güvenle çevirmenizi sağlar. Sökülebilir iç camlar ise iki cam arasına kaçan yağ lekelerini temizlemenize imkan tanır.',
      numbersExplained:
        'En az 1 kademeli teleskopik ray günlük konforu çok artırır; çocuklu veya küçük mutfaklı evlerde 3 camlı kapı dış sıcaklığı belirgin biçimde düşük tutar.',
      whoNeedsIt:
        'Teleskopik ray ve sökülebilir 3 camlı kapı herkese önerilir; sıcaklık probu ise yalnızca sık et/rosto pişiren meraklılara gereklidir.',
      marketingTrap:
        'Wi-Fi fırın kontrolü güvenlik gereği kapak açılıp kapanmadan uzaktan çalışmayabilir; günlük pişirmede neredeyse hiç aranmaz.',
    },
    {
      id: 'an-davlumbaz-emis-ses',
      name: 'Davlumbaz Tipi, Emiş Gücü (m³/h) ve Ses Seviyesi (dB)',
      subGroup: 'Davlumbaz',
      iconKey: 'wind',
      priority: 'SART',
      priceImpact: '₺₺',
      priceNote: 'Yüksek emiş + düşük dB birlikte olunca fiyat artar',
      deltaLabel: '+ yemek kokusu salona yayılmaz',
      deltaType: 'positive',
      whatIsIt:
        'Duvar tipi (eğimli/T-tipi), sürgülü (teleskopik), dolap içi gizli veya ada tipi olabilir. Emiş gücü saatte kaç metreküp havayı çektiğini (m³/h) gösterir.',
      practicalDifference:
        'Açık mutfakta kızartma yaparken 300 m³/h’lik zayıf bir aspiratör kokuyu tutamaz. Öte yandan çok gürültülü (70+ dB) bir davlumbazı başınız ağrıdığı için açmak istemezsiniz; bu yüzden emiş kadar ses seviyesi de önemlidir.',
      numbersExplained:
        'İdeal emiş hesabı: Mutfak alanı (m²) × tavan yüksekliği (~2,7 m) × 10–12 hava değişimi. Örnek: 12 m² mutfak → ~356 m³/h yeterliyken, 25 m² açık mutfak-salon için 600–750+ m³/h hedeflenmelidir. Ses için normal kademede 55–62 dB makuldür.',
      whoNeedsIt:
        'Kapalı küçük mutfakta 400–550 m³/h; açık mutfak ve sık kızartma yapılan evlerde 600–800 m³/h ve bulaşık makinesinde yıkanabilen alüminyum yağ filtresi şarttır.',
      marketingTrap:
        'Katalogda yazan maksimum m³/h değeri çoğu zaman yalnızca "Yoğun/Boost" modunda ve 150 mm düz baca borusunda ölçülür; 120 mm dar veya çok dirsekli baca borusu emişi %30–40 düşürür.',
    },
    {
      id: 'an-davlumbaz-baca-karbon',
      name: 'Bacalı (Kanallı) vs Bacasız (Karbon Filtreli) Kullanım ve Otomatik Çalışma',
      subGroup: 'Davlumbaz',
      iconKey: 'filter',
      priority: 'SART',
      priceImpact: '₺',
      priceNote: 'Karbon filtre 4–6 ayda bir yenilenen sarf malzemesidir',
      deltaLabel: '+ bacalı sistem %30+ daha verimli',
      deltaType: 'positive',
      whatIsIt:
        'Bacalı kurulumda yemek buharı ve kokusu boruyla doğrudan dışarı atılır. Baca çıkışı yoksa hava aktif karbon filtreden geçirilip temizlenerek tekrar mutfağa geri verilir.',
      practicalDifference:
        'Bacalı sistem hem kokuyu hem de buharı (nemi) evden dışarı atar ve filtre masrafı çıkarmaz. Karbon filtreli kurulum kokuyu azaltır ama su buharını odada bırakır, sesi biraz artırır ve emiş gücünü ~%20–30 düşürür.',
      numbersExplained:
        'Karbon filtreler kullanım sıklığına göre genelde 4–6 ayda bir değiştirilir. Ocak-davlumbaz arası otomatik bağlantı (Hob2Hood vb.) hoş ama zorunlu olmayan bir konfordur.',
      whoNeedsIt:
        'Mutfağınızda baca çıkışı varsa kesinlikle bacalı (mümkünse 120–150 mm pürüzsüz boruyla) bağlatın.',
      marketingTrap:
        'Bazı satıcılar "baca yoksa hiç sorun değil karbon filtre aynı işi görür" der; oysa karbon filtre zorunlu bir B planıdır ve ekstra filtre maliyeti + daha düşük emiş demektir.',
    },
    {
      id: 'an-nis-olculeri',
      name: 'Türkiye Standart Ankastre Niş Ölçüleri (Ölçü Uyum Rehberi)',
      subGroup: 'Ölçü & Montaj',
      iconKey: 'ruler',
      priority: 'SART',
      priceImpact: 'Standart',
      priceNote: 'Yanlış ölçü mermer/dolap kırma maliyeti doğurur',
      deltaLabel: '+ sorunsuz tek seferde montaj',
      deltaType: 'positive',
      whatIsIt:
        'Ankastre cihazların dış yüzü değil, dolap ve mermer içinde bırakılması gereken kesim (niş) boşluklarıdır.',
      practicalDifference:
        'En sık yapılan hata 60 cm’lik ocağın dış cam ölçüsüne bakıp mermeri 60 cm kestirmektir; oysa 60 cm ocağın mermer kesimi 56×49 cm’dir, 60 cm kesilirse ocak delikten aşağı düşer!',
      numbersExplained:
        'Standart 60’lık fırın nişi: 56–56,8 cm genişlik × 59–60 cm yükseklik × min. 55 cm derinlik. Standart 60’lık ocak tezgah kesimi: 56×49 cm. Davlumbaz alt mesafesi: gazlı ocakta min. 65 cm, elektrikli/indüksiyonda 50–60 cm. Davlumbaz genişliği asla ocaktan dar olmamalıdır.',
      whoNeedsIt:
        'Ankastre alan her çift tezgah ve dolap kestirmeden önce seçtiği modelin resmi montaj föyünü marangoz ve mermerciye teslim etmelidir.',
      marketingTrap:
        'Tüm 75 cm ve 90 cm ocakların tezgah kesimi aynı standartta değildir; model değiştiğinde mermer kesimi tutmayabilir, önce ürünü belirleyip sonra mermer kestirin.',
    },
  ],
  expertTips: [
    {
      title: 'Ankastre setin 3 parçasını da aynı markadan almak zorunda değilsiniz',
      body: 'Set kampanyaları çoğu zaman fiyat avantajı sağlar; ancak bir markanın fırını çok iyiyken davlumbazı gürültülü veya zayıf olabilir. Özellikle gizli/teleskopik davlumbaz kullanıyorsanız davlumbazı emiş gücü ve sessizliğine göre bağımsız seçebilirsiniz.',
    },
    {
      title: '65 cm geniş ocaklar çoğu zaman standart 56×49 cm mermer deliğine uyar',
      body: '60 cm ocakta iki büyük tencere yan yana sığmıyor diye mermeri büyütmeden önce 65 cm’lik "standart kesime uyumlu" ocakları inceleyin; mevcut 56×49 cm boşluğa oturup yanlardan biraz daha ferah tencere aralığı sunabilirler (montaj föyünden teyit edin).',
    },
    {
      title: 'Gazlı ocak kurulumunda doğalgaz/LPG enjektör dönüşümünü sorun',
      body: 'Türkiye’de doğalgaz olan evler için ocaklar fabrika çıkışlı doğalgaz enjektörlü gelir; ancak henüz doğalgaz bağlanmamış yeni sitelerde veya yazlıkta tüp (LPG) kullanacaksanız dönüşüm memesini yetkili servisin yapması güvenlik ve garanti için şarttır.',
    },
    {
      title: 'Davlumbazda akordeon (spiral) alüminyum boruyu mümkün olduğunca kısa ve az dirsekli tutun',
      body: 'Her 90 derecelik keskin kıvrım ve daraltma aparatı davlumbazın gerçek emiş gücünü ciddi biçimde düşürür ve uğultu sesini artırır. 150 mm çıkışı mecbur kalmadıkça 100 mm’ye düşürmeyin.',
    },
  ],
  comparisons: [
    {
      id: 'an-ocak-kars',
      title: 'Gazlı vs Vitroseramik vs İndüksiyon Ocak',
      optionALabel: 'Gazlı Ocak',
      optionBLabel: 'İndüksiyon (vs Vitroseramik)',
      rows: [
        {
          criterion: 'Pişirme hızı ve hassasiyet',
          optionA: 'Anlık alev kontrolü, orta-hızlı',
          optionB: 'İndüksiyon en hızlı + çok hassas · Vitroseramik en yavaş',
          diff: '+ İndüksiyon ~2x hızlı kaynatır',
          diffTone: 'b',
        },
        {
          criterion: 'Temizlik kolaylığı',
          optionA: 'Izgara ve brülör başlıklarını söküp yıkamak gerekir',
          optionB: 'İndüksiyon düz cam + yüzey yanmadığı için 10 sn’de silinir',
          diff: '+ İndüksiyon temizlikte açık ara lider',
          diffTone: 'b',
        },
        {
          criterion: 'Güvenlik',
          optionA: 'Açık alev (gaz emniyet ventili şart)',
          optionB: 'İndüksiyon alevsiz ve hızlı soğur · Vitro uzun süre sıcak kalır',
          diff: '+ İndüksiyon çocuklu evde güvenli',
          diffTone: 'b',
        },
        {
          criterion: 'Tencere ve altyapı şartı',
          optionA: 'Her tencere uyar, doğalgaz hattı yeter',
          optionB: 'Mıknatıs tutan tencere + güçlü elektrik hattı (sigorta) ister',
          diff: '+ Gazlıda altyapı ve tencere zahmeti yok',
          diffTone: 'a',
        },
        {
          criterion: 'İşletme maliyeti (TR 2026)',
          optionA: 'Doğalgaz kWh bazında elektrikten daha ekonomik',
          optionB: 'İndüksiyon yüksek verimli (%85+) ama elektrik tarifesine tabi',
          diff: 'Doğalgazda aylık maliyet biraz daha düşük',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Elektrik altyapınız uygunsa ve çeyiz tencerelerinizi indüksiyon uyumlu seçiyorsanız hız ve temizlikte indüksiyon harikadır. Mevcut doğalgaz hattı, düşük işletme maliyeti ve tüm tencerelerle uyum istiyorsanız gazlı ocak en risksiz tercihtir; vitroseramikten mümkünse kaçının.',
    },
    {
      id: 'an-temizlik-kars',
      title: 'Buharlı vs Katalitik vs Pirolitik Fırın Temizliği',
      optionALabel: 'Buharlı / Katalitik',
      optionBLabel: 'Pirolitik (Kendini Yakan)',
      rows: [
        {
          criterion: 'Temizlik başarısı',
          optionA: 'Buhar yağı yumuşatır (elle silinir); katalitik yağı emer',
          optionB: '~480–500°C’de tüm yağı küle çevirir, tek bezle alınır',
          diff: '+ Pirolitik en zahmetsiz sonuç',
          diffTone: 'b',
        },
        {
          criterion: 'Satın alma fiyatı',
          optionA: 'Ekonomik ve orta segmentte yaygın',
          optionB: '4 camlı özel gövde nedeniyle üst segment fiyat',
          diff: '− Pirolitik bütçeyi belirgin artırır',
          diffTone: 'a',
        },
        {
          criterion: 'Kullanım ve koku',
          optionA: 'Kokusuz, hızlı ve güvenli',
          optionB: '2–3 saat sürer, yüksek ısı ve hafif yanık kokusu çıkarır',
          diff: 'Buharlıda sıfır koku/ısı',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Çoğu çift için buharlı temizlik + sökülebilir iç cam (veya arka katalitik panel) fazlasıyla yeterlidir; fırında haftada birkaç kez ağır yağlı et pişirenler bütçe varsa pirolitiği düşünebilir.',
    },
    {
      id: 'an-statik-turbo',
      title: 'Statik (Alt-Üst) vs Turbo (Fanlı) Fırın Pişirme',
      optionALabel: 'Statik (Alt-Üst Rezistans)',
      optionBLabel: 'Gerçek Turbo (Fan + Halka Rezistans)',
      rows: [
        {
          criterion: 'En iyi olduğu yemekler',
          optionA: 'Kek, pandispanya, sufle, mayalı tek tepsi ekmek',
          optionB: 'Aynı anda 2–3 tepsi kurabiye, börek, sebze, tavuk kızartma',
          diff: 'İkisi de aynı fırında bulunmalıdır',
          diffTone: 'neutral',
        },
        {
          criterion: 'Isı dağılımı ve hız',
          optionA: 'Sakin ısı, kurutmaz; tek tepside ideal',
          optionB: 'Sıcak havayı döndürür, ~%15–20 daha hızlı ve eşit pişirir',
          diff: '+ Turbo çoklu tepside şart',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Alacağınız ankastre fırında mutlaka hem statik hem de gerçek (fan destekli) turbo fonksiyonu bir arada bulunmalıdır; böylece kekte statik, börek/çoklu tepside turbo kullanırsınız.',
    },
    {
      id: 'an-genislik-kars',
      title: '60 cm vs 75 cm vs 90 cm Ankastre Genişliği',
      optionALabel: '60 cm (Standart)',
      optionBLabel: '75 cm / 90 cm (Geniş)',
      rows: [
        {
          criterion: 'Mutfak uyumu',
          optionA: 'Türkiye’deki mutfakların ~%90’ı 60 cm’e göredir',
          optionB: 'Özel geniş dolap, mermer kesimi ve 90 cm davlumbaz ister',
          diff: '+ 60 cm hazır dairelere tam uyar',
          diffTone: 'a',
        },
        {
          criterion: 'Ocak gözü ve tencere rahatlığı',
          optionA: '4 gözlü; çok büyük 2 tencere yan yana sıkışabilir',
          optionB: '5 gözlü (ortada wok), geniş tencereler rahatça sığar',
          diff: '+ 75 cm kalabalık sofrada çok ferah',
          diffTone: 'b',
        },
        {
          criterion: 'Fiyat ve bulunabilirlik',
          optionA: 'En rekabetçi fiyat ve en çok yedek parça',
          optionB: 'Hem ocak hem 90’lık davlumbazda belirgin maliyet artışı',
          diff: '+ 60 cm fiyat-performans lideri',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Hazır bir apartman mutfağına giriyorsanız 60 cm standarttır (ferahlık isterseniz 56×49 kesime uyan 65 cm ocaklara bakın). Sıfırdan geniş mutfak yaptırıyorsanız 75 cm ocak + 90 cm davlumbaz çok konforlu bir ikilidir.',
    },
    {
      id: 'an-emis-kars',
      title: '400 m³/h vs 700–800 m³/h Davlumbaz Emiş Gücü',
      optionALabel: '350–450 m³/h',
      optionBLabel: '650–800 m³/h',
      rows: [
        {
          criterion: 'Uygun mutfak alanı',
          optionA: '8–14 m² kapalı mutfaklar',
          optionB: '20–35 m² açık (Amerikan) mutfak ve geniş salonlar',
          diff: 'Mutfak hacmine göre seçilmeli',
          diffTone: 'neutral',
        },
        {
          criterion: 'Kızartma ve balık kokusu',
          optionA: 'Hafif yemeklerde yeterli, yoğun buharda zorlanır',
          optionB: 'Orta kademede bile güçlü ve sessiz çekiş',
          diff: '+ yüksek kapasiteli motor orta kademede daha sessiz çalışır',
          diffTone: 'b',
        },
        {
          criterion: 'Boru çapı ihtiyacı',
          optionA: '120 mm boruda bile performansını korur',
          optionB: 'Tam performans için 150 mm baca çıkışı önerilir',
          diff: 'Dar baca 800 m³/h’yi boğabilir',
          diffTone: 'neutral',
        },
      ],
      conclusion:
        'Sonuç: Kapalı küçük mutfakta 450–550 m³/h yeterlidir; açık mutfakta ise 650+ m³/h seçip 2. kademede hem güçlü hem sessiz kullanmak en iyi stratejidir.',
    },
    {
      id: 'an-bacali-bacasiz',
      title: 'Bacalı (Kanallı) vs Bacasız (Karbon Filtreli) Davlumbaz',
      optionALabel: 'Bacalı (Dışarı Atış)',
      optionBLabel: 'Bacasız (Karbon Filtre)',
      rows: [
        {
          criterion: 'Koku ve buhar giderme',
          optionA: 'Hem kokuyu hem nemi/buharı tamamen dışarı atar',
          optionB: 'Kokuyu azaltır, su buharını mutfağa geri üfler',
          diff: '+ Bacalı açık ara daha etkili',
          diffTone: 'a',
        },
        {
          criterion: 'Sürekli maliyet',
          optionA: 'Yok (sadece alüminyum yağ filtresi yıkanır)',
          optionB: '4–6 ayda bir yeni karbon filtre alınır',
          diff: '− Karbon filtre düzenli masraf çıkarır',
          diffTone: 'a',
        },
        {
          criterion: 'Emiş kaybı ve ses',
          optionA: 'Nominal performans',
          optionB: 'Emişte ~%20–30 düşüş ve biraz daha yüksek ses',
          diff: '+ Bacalı daha sessiz ve güçlü',
          diffTone: 'a',
        },
      ],
      conclusion:
        'Sonuç: Evde baca çıkışı varsa mutlaka bacalı kurulum yaptırın; karbon filtreyi yalnızca baca imkânının hiç olmadığı dairelerde tercih edin.',
    },
    {
      id: 'an-set-tektek',
      title: 'Hazır Ankastre Set mi, Parçaları Tek Tek Seçmek mi?',
      optionALabel: '3’lü Hazır Ankastre Set',
      optionBLabel: 'Tek Tek (Karma) Seçim',
      rows: [
        {
          criterion: 'Toplam fiyat',
          optionA: 'Paket indirimiyle genellikle %10–20 daha avantajlı',
          optionB: 'Toplamda daha pahalıya gelebilir',
          diff: '+ Set fiyat avantajlı',
          diffTone: 'a',
        },
        {
          criterion: 'Renk ve cam tonu uyumu',
          optionA: 'Aynı seri olduğu için siyah/beyaz/inox tonu birebir tutar',
          optionB: 'Farklı markaların beyaz veya inox tonları hafifçe ayrışabilir',
          diff: '+ Set görsel olarak uyumlu',
          diffTone: 'a',
        },
        {
          criterion: 'Zayıf halka riski',
          optionA: 'Setlerde davlumbaz veya fırın bazen alt seri kalabilir',
          optionB: 'Her parçada en iyi fiyat-performansı seçebilirsiniz',
          diff: '+ Karma seçimde performans özgürlüğü',
          diffTone: 'b',
        },
      ],
      conclusion:
        'Sonuç: Bütçe ve renk uyumu için 3’lü set avantajlıdır; ancak setin içindeki davlumbazın emiş gücünü (m³/h) ve fırının turbo/teleskopik ray özelliklerini tek tek kontrol edip zayıf parça varsa yalnızca o parçayı yükseltin.',
    },
  ],
  budgetNote:
    'Ankastre setlerde fiyat farkını en çok indüksiyon ocak, pirolitik temizlik, buhar destekli fırın ve sessiz/yüksek emişli davlumbaz belirler. Aralık 2026 güncel çeyiz set kampanyalarını parçaların teknik kodlarına bakarak kıyaslayın.',
  budgetTiers: [
    {
      tier: 'Ekonomik',
      audience: 'Kirada oturan veya mutfağı temel düzeyde kurmak isteyen çiftler',
      expect: '60 cm gaz emniyetli emaye/cam ocak, 65–70 L fanlı fırın (buharlı temizlik), 400–500 m³/h piramit veya sürgülü davlumbaz.',
      skip: 'İndüksiyon, pirolitik temizlik, teleskopik çoklu ray, Wi-Fi, otomatik davlumbaz bağlantısı.',
      typicalTrap: 'Fırında gerçek turbo (halka rezistans) yerine sadece basit fan olması veya davlumbazın 300 m³/h altında çok sesli kalması.',
    },
    {
      tier: 'Dengeli',
      audience: 'Çoğu yeni evli çift için en verimli ve uzun ömürlü üçlü',
      expect: 'Döküm ızgaralı + wok gözlü 60/65 cm gazlı (veya güç yönetimli indüksiyon) ocak, 70+ L gerçek turbo + teleskopik ray + 3 camlı fırın, 600–650 m³/h sessiz ve yıkanabilir filtreli davlumbaz.',
      skip: 'Pirolitik temizlik, et probu, dahili dokunmatik tarif ekranları, Wi-Fi.',
      typicalTrap: 'Set indirimine aldanıp 350 m³/h’lik zayıf davlumbazı açık mutfağa takmak.',
    },
    {
      tier: 'Üst Segment',
      audience: 'Sık yemek/hamur işi yapan, açık mutfaklı ve yüksek konfor arayanlar',
      expect: 'FlexZone indüksiyon ocak, buhar destekli + pirolitik/katalitik + soft-close kapaklı fırın, 700–850 m³/h düşük dB BLDC motorlu davlumbaz.',
      skip: 'Sadece marka prestiji için gereksiz yüksek fiyatlı ve yedek parçası zor bulunan niş tasarımlar.',
      typicalTrap: 'Mutfak elektrik sigortasını kontrol ettirmeden 7,4 kW indüksiyon ocak almak veya dar baca borusuna dev davlumbaz bağlamak.',
    },
  ],
  techTransitions: [
    {
      id: 'an-t1',
      iconKey: 'flame',
      from: 'Sac ızgaralı klasik gazlı / vitroseramik',
      to: 'Döküm ızgaralı gazlı veya İndüksiyon ocak',
      whyItMatters: 'Döküm ızgara sağlamlık sağlarken indüksiyon alevsiz güvenlik, yarı yarıya pişirme süresi ve saniyeler içinde temizlik sunar.',
    },
    {
      id: 'an-t2',
      iconKey: 'sparkles',
      from: 'Zor silinen sabit camlı statik fırın',
      to: 'Gerçek 3D Turbo + Buharlı/Katalitik + Sökülebilir 3 Cam',
      whyItMatters: 'Çoklu tepside eşit pişirme sağlar ve fırın temizleme süresini ciddi oranda kısaltır.',
    },
    {
      id: 'an-t3',
      iconKey: 'wind',
      from: 'Gürültülü, zayıf çekişli aspiratör',
      to: 'BLDC inverter motorlu, LED ışıklı, 600+ m³/h davlumbaz',
      whyItMatters: 'Açık mutfaklarda hem kokuyu hızla çeker hem de sohbeti bozmayan ses seviyelerinde çalışır.',
    },
  ],
  marketingTraps: [
    {
      title: 'Fırında "AirFry Özellikli" Pahalı Model Etiketi',
      reason: 'Çoğu fırında bu özellik yüksek fanlı turbo programı + delikli bir tepsidir; küçük hacimli tezgah üstü airfryer hızını vermez.',
    },
    {
      title: 'Vitroseramik Ocağı İndüksiyon Sanmak',
      reason: 'İkisi de düz siyah camdır ama vitroseramik eski rezistanslıdır; geç ısınır, geç soğur ve çok daha fazla elektrik harcar.',
    },
    {
      title: 'Ankastre Setin İçindeki "Zayıf Davlumbaz"',
      reason: 'Kampanyalı 3’lü setlerde fırın ve ocak iyi tutulurken maliyeti düşürmek için en çok davlumbazın emiş gücünden ve sessizliğinden kısılır.',
    },
    {
      title: '50+ Hazır Otomatik Yemek Tarifi Ekranı',
      reason: 'Çoğu kullanıcı kendi derece (180°C) ve süresini ayarlar; hazır tarif menüleri ilk aydan sonra neredeyse hiç açılmaz.',
    },
    {
      title: 'Ocak Dış Ölçüsüyle Tezgah Kesimini Karıştırmak',
      reason: '60 cm ocak 60 cm deliğe değil 56×49 cm deliğe oturur; yanlış kesilen tezgah mermer değişimi gerektirir.',
    },
    {
      title: 'Wi-Fi Ankastre Fırın',
      reason: 'Yemeği fırına zaten fiziksel olarak siz koyduğunuz için uzaktan başlatma hem güvenlik sınırlamalarına takılır hem de pratikte nadir kullanılır.',
    },
  ],
  profiles: [
    {
      profile: '1–2 Kişilik Çift',
      summary: 'Temizliği kolay, standart 60 cm uyumlu dengeli bir 3’lü set yeterlidir.',
      focusSpecs: ['60 cm döküm ızgaralı gazlı veya indüksiyon', '65–72 L gerçek turbo fırın', 'Teleskopik ray + buharlı temizlik', '550–650 m³/h davlumbaz'],
    },
    {
      profile: 'Çocuklu Aile',
      summary: 'Güvenlik (soğuk kapı, çocuk kilidi, alevsiz pişirme) ön plandadır.',
      focusSpecs: ['İndüksiyon ocak (veya gaz emniyetli ocak)', '3 camlı soğuk fırın kapısı', 'Çocuk kilidi', 'Yüksek emişli bacalı davlumbaz'],
    },
    {
      profile: 'Küçük Daire / Kiracı',
      summary: 'Mevcut dolap ve mermer kesimine tam uyan ekonomik-dengeli modeller seçilmelidir.',
      focusSpecs: ['56×49 cm kesime uyan 60 cm ocak', 'Standart 56×59 cm fırın nişi', 'Sürgülü/gizli veya 60 cm duvar davlumbazı', 'Doğalgaz/LPG uyumu kontrolü'],
    },
    {
      profile: 'Geniş Mutfak / Açık Salon',
      summary: 'Koku salona geçmemeli, aynı anda birden fazla yemek rahat pişmelidir.',
      focusSpecs: ['65 veya 75 cm ocak (wok gözlü)', '700–800 m³/h düşük dB davlumbaz (bacalı)', '150 mm baca bağlantısı', 'Buhar destekli 3D turbo fırın'],
    },
    {
      profile: 'Bütçe Odaklı Çeyiz',
      summary: 'Set kampanyalarından yararlanıp gereksiz ekran ve pirolitiği eleyin.',
      focusSpecs: ['3’lü kampanya seti', 'Gaz emniyetli ocak + turbo fırın', 'En az 450–500 m³/h davlumbaz', 'Yıkanabilir alüminyum yağ filtresi'],
    },
    {
      profile: 'Uzun Yıllık Kullanım',
      summary: 'Sağlam malzeme ve kolay temizlenebilir mekanik detaylara yatırım yapın.',
      focusSpecs: ['Döküm ızgara veya kaliteli indüksiyon camı', 'Katalitik/pirolitik veya sökülebilir 3 cam', 'Metal/sağlam düğmeler', 'Yaygın servis ve kolay filtre tedariği'],
    },
  ],
  preBuyChecklist: [
    {
      title: 'Ölçü ve Kesim Doğrulaması',
      items: [
        'Fırın dolap boşluğunu ölçün: standart 56–56,8 cm (G) × 59–60 cm (Y) × min. 55 cm (D).',
        'Ocak mermer kesimini ölçün: standart 56 × 49 cm. Mermer henüz kesilmediyse kesinlikle seçilen modelin montaj föyünü bekleyin.',
        'Ocak üstü ile davlumbaz altı mesafeyi kontrol edin: gazlıda en az 65 cm, elektrikli/indüksiyonda 50–60 cm.',
      ],
    },
    {
      title: 'Altyapı (Gaz, Elektrik, Baca)',
      items: [
        'İndüksiyon ocak alacaksanız elektrikçiye pano sigortasını (32A/25A) ve kablo kesitini mutlaka kontrol ettirin.',
        'Fırın ve ocak için tezgah arkasında topraklı priz (ve gazlıysa erişilebilir doğalgaz vanası) hazır olsun.',
        'Davlumbaz baca çıkışının çapını (120 veya 150 mm) ve merkeze hizasını kontrol edin; baca yoksa karbon filtre siparişi verin.',
      ],
    },
    {
      title: 'Kurulum ve Garanti',
      items: [
        'Fırın dolabının arkasında hava tahliye boşluğu bırakıldığını marangoza teyit ettirin.',
        'Doğalgaz bağlantısı esnek çelik hortumla ve yetkili servis/dağıtım kurallarına uygun yapılmalıdır.',
      ],
    },
  ],
  commonMistakes: [
    {
      title: 'Ürünü seçmeden mermer kestirmek',
      detail: 'Özellikle 65/75/90 cm ocaklarda ve bazı özel tasarımlarda kesim ölçüleri birkaç santimetre değişebilir.',
    },
    {
      title: 'Gazlı ocak üstüne davlumbazı 50–55 cm yakına takmak',
      detail: '65 cm’nin altındaki mesafe hem güvenlik/yangın riski oluşturur hem de davlumbazın yağ filtresi ve elektronik kartını sıcaktan bozar.',
    },
    {
      title: 'Elektrik tesisatını kontrol etmeden indüksiyon ocak almak',
      detail: 'Eski binalardaki ince kablolu normal priz hattı yüksek güçlü indüksiyon ocakta sürekli sigorta attırır veya ısınma riski yaratır.',
    },
    {
      title: 'Ocaktan daha dar davlumbaz seçmek',
      detail: '75 cm ocağın üstüne 60 cm davlumbaz takarsanız kenardaki gözlerden yükselen buhar doğrudan dolaplara ve odaya dağılır.',
    },
    {
      title: 'Ankastre fırın dolabının arkasını tamamen kapalı bırakmak',
      detail: 'Hava sirkülasyonu olmayan kapalı dolaplarda fırın aşırı ısınır, kontrol kartı ömrü kısalır ve yan dolap kaplamaları kabarma yapabilir.',
    },
  ],
  faqs: [
    {
      question: 'Standart 60 cm ankastre fırın ve ocak için dolap/mermer ölçüsü kaç cm olmalıdır?',
      answer:
        'Standart 60 cm fırın için dolap nişi 56–56,8 cm genişlik, 59–60 cm yükseklik ve en az 55 cm derinliktedir. 60 cm ocak için tezgah kesimi ise genellikle 56×49 cm’dir. Yine de kesim yapılmadan önce seçilen modelin montaj föyü mağazada doğrulanmalıdır.',
      relatedHash: '#araclar/ankastre-olcu',
      relatedLabel: 'Ankastre Ölçü Kontrol Aracını kullan',
    },
    {
      question: 'Gazlı ocak mı indüksiyon ocak mı daha avantajlı?',
      answer:
        'İndüksiyon çok daha hızlı kaynatır, alevsiz olduğu için güvenlidir ve düz camı saniyeler içinde silinir; ancak mıknatıs tutan tencere ve uygun elektrik tesisatı gerektirir. Gazlı ocak ise mevcut doğalgaz hattı ve her tencereyle uyumlu olması nedeniyle en zahmetsiz seçenektir.',
      relatedHash: '#araclar/karsilastir',
      relatedLabel: 'Gazlı vs İndüksiyon tablosunu aç',
    },
    {
      question: 'Ankastre fırınlarda enerji etiketi neden hâlâ A+ görünüyor?',
      answer:
        'Avrupa Birliği ve Türkiye’de buzdolabı, bulaşık, çamaşır, TV ve Temmuz 2025 itibarıyla kurutma makineleri yeni A–G ölçeğine geçti; ancak ev tipi fırınlar Aralık 2026 itibarıyla henüz yeniden ölçeklendirilmediği için A+++ – D etiketini kullanmaya devam etmektedir.',
      relatedHash: '#sozluk',
      relatedLabel: 'Enerji Etiketi açıklamasını oku',
    },
    {
      question: 'Ocak ile davlumbaz arasında en az kaç cm boşluk olmalıdır?',
      answer:
        'Gazlı ocaklarda alev ısısı nedeniyle en az 65 cm mesafe güvenlik standardıdır. Elektrikli ve indüksiyon ocaklarda ise açık alev olmadığı için bu mesafe üreticiye göre 50–60 cm aralığına kadar inebilir.',
    },
    {
      question: 'Mutfağımda baca yok, ankastre davlumbaz kullanabilir miyim?',
      answer:
        'Evet, davlumbazı aktif karbon filtre takarak bacasız (iç sirkülasyon) modda kullanabilirsiniz. Ancak karbon filtre su buharını dışarı atmaz, emiş gücünü bir miktar düşürür ve 4–6 ayda bir yenilenmesi gerekir.',
    },
    {
      question: 'Ankastre setin 3 parçasını farklı markalardan almak mantıklı mı?',
      answer:
        '3’lü setler paket indirimi ve birebir cam/renk tonu uyumu sunar. Ancak setin içindeki davlumbaz zayıf veya sesliyse, özellikle dolap içi gizli davlumbazda farklı ve daha güçlü bir model seçmek tamamen mantıklıdır.',
    },
    {
      question: 'İndüksiyon ocak tencerelerimi değiştirmemi gerektirir mi?',
      answer:
        'Tabanı ferromanyetik (mıknatıs tutan) çelik ve döküm tencereler indüksiyonda çalışır; saf alüminyum, bakır, cam ve bazı ince tabanlı granit görünümlü tavalar çalışmaz. Çeyiz tencere seti almadan önce tabanında "indüksiyon uyumlu" işareti arayın.',
    },
    {
      question: 'Pirolitik temizlikli fırın almaya değer mi?',
      answer:
        'Haftada birkaç kez ağır yağlı fırın yemekleri pişiriyorsanız 480–500°C’de yağı küle çeviren pirolitik temizlik büyük rahatlıktır. Daha seyrek fırın kullanan çiftler için buharlı temizlik ve sökülebilir cam kapak çok daha bütçe dostu ve yeterli bir çözümdür.',
    },
  ],
  recommendedTools: [
    {
      toolId: 'ankastre-olcu',
      title: 'Ankastre Ölçü Kontrol Aracı',
      desc: 'Mutfağındaki dolap ve mermer ölçülerini gir, standart niş ve güvenlik mesafesini anında test et.',
      hash: '#araclar/ankastre-olcu',
    },
    {
      toolId: 'sihirbaz',
      title: 'Bana Hangisi Uygun?',
      desc: 'Mutfak tipine ve pişirme alışkanlığına göre ocak, fırın ve davlumbaz özelliklerini belirle.',
      hash: '#araclar/sihirbaz',
    },
    {
      toolId: 'karsilastir',
      title: 'Yan Yana Karşılaştır',
      desc: 'Gazlı vs İndüksiyon veya Katalitik vs Pirolitik farklarını net tablo ile incele.',
      hash: '#araclar/karsilastir',
    },
  ],
};
