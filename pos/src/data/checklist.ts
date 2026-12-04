import type { ChecklistItemData } from '../types/guide';

export const checklistItems: ChecklistItemData[] = [
  // 1. Ölçü ve Mekân Kontrolü
  {
    id: 'olcu-buzdolabi',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Buzdolabı nişinin genişlik, yükseklik ve derinliğini (+5 cm hava payıyla) ölçtüm.',
    note: 'Ayrıca bina girişi, asansör ve mutfak kapısı geçiş genişliğini teyit edin.',
  },
  {
    id: 'olcu-ankastre-firin',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Ankastre fırın dolap boşluğunu ölçtüm (standart 60’lık niş: 56×59×55 cm).',
    note: 'Dolap arkasında ısı tahliye boşluğu bırakıldığını marangoza sorun.',
  },
  {
    id: 'olcu-ankastre-ocak',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Ocak tezgah kesimini ürün montaj föyüne göre doğruladım (60 cm için genelde 56×49 cm).',
    note: 'Mermeri seçeceğiniz ocağın teknik çizimi gelmeden kestirmeyin.',
  },
  {
    id: 'olcu-davlumbaz',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Ocak-davlumbaz mesafesini kontrol ettim (gazlıda min. 65 cm, indüksiyonda 50–60 cm).',
    note: 'Davlumbaz genişliği alttaki ocaktan asla dar olmamalıdır.',
  },
  {
    id: 'olcu-bulasik',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Bulaşık makinesi boşluğunun 60 cm tam boya uygunluğunu ve tezgah yüksekliğini ölçtüm.',
    note: 'Tam ankastre ise mobilya kapağı ölçüsünü mutfakçıyla netleştirin.',
  },
  {
    id: 'olcu-kurutma',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Kurutma makinesi yerleşimini (yan yana veya kule montajı) ve kapı açılma alanını ölçtüm.',
    note: 'Kule montajında alttaki çamaşır makinesinin derinliğini ve uyumlu kiti teyit edin.',
  },
  {
    id: 'olcu-tv',
    group: '1. Ölçü ve Mekân Kontrolü',
    text: 'Koltuk-TV mesafesini ve TV ünitesi uzunluğunu (iki ayak aralığı dahil) ölçtüm.',
    note: 'Duvara asılacaksa VESA uyumlu askı ve göz hizası yüksekliğini belirleyin.',
  },
  // 2. Elektrik, Gaz ve Tesisat Altyapısı
  {
    id: 'alt-priz',
    group: '2. Elektrik, Gaz ve Tesisat Altyapısı',
    text: 'Her büyük cihaz (buzdolabı, bulaşık, fırın, kurutma) için ayrı topraklı duvar prizi hazır.',
    note: 'Yüksek güç çeken cihazları ucuz üçlü prize birlikte bağlamayın.',
  },
  {
    id: 'alt-induksiyon',
    group: '2. Elektrik, Gaz ve Tesisat Altyapısı',
    text: 'İndüksiyon ocak seçildiyse pano sigortasını (25–32A) ve kablo kesitini elektrikçiye kontrol ettirdim.',
    note: 'Eski binalarda güç yönetimli (Power Management) model veya ayrı hat gerekir.',
  },
  {
    id: 'alt-gaz-baca',
    group: '2. Elektrik, Gaz ve Tesisat Altyapısı',
    text: 'Doğalgaz vanası/LPG dönüşümü ihtiyacını ve davlumbaz baca çıkışı çapını (120/150 mm) netleştirdim.',
    note: 'Baca yoksa uyumlu aktif karbon filtre siparişi eklenmelidir.',
  },
  {
    id: 'alt-su-kirec',
    group: '2. Elektrik, Gaz ve Tesisat Altyapısı',
    text: 'Bulaşık ve kurutma gider bağlantılarını kontrol ettim; bölgemin su kireç durumunu öğrendim.',
    note: 'Kurutma makinesi direkt gidere bağlanırsa su haznesi boşaltma zahmeti biter.',
  },
  // 3. Mağaza ve Teknik Etiket Doğrulaması
  {
    id: 'mag-etiket',
    group: '3. Mağaza ve Teknik Etiket Doğrulaması',
    text: 'Yeni A–G enerji etiketlerini (net litre, 100 döngü kWh, dB, yoğuşma/iklim sınıfı) QR kodla doğruladım.',
    note: 'Buzdolabında SN–T iklim sınıfını, kurutmada Temmuz 2025 sonrası A–G etiketini kontrol edin.',
  },
  {
    id: 'mag-tv-gercek',
    group: '3. Mağaza ve Teknik Etiket Doğrulaması',
    text: 'TV’de gerçek yenileme hızını (60/120 Hz), yerel karartmayı ve yerli uygulama desteğini teyit ettim.',
    note: 'Showroom Canlı/Vivid modu yerine Sinema/Filmmaker modunda kıyaslama yapın.',
  },
  {
    id: 'mag-butce',
    group: '3. Mağaza ve Teknik Etiket Doğrulaması',
    text: 'Çeyiz paket kampanyalarını tekil ürün fiyatlarıyla ve tam model kodlarıyla karşılaştırdım.',
    note: 'Paket içindeki zayıf bir parça (ör. düşük emişli davlumbaz) olup olmadığını kontrol edin.',
  },
  // 4. Teslimat, Kurulum ve Garanti
  {
    id: 'gar-bekletme',
    group: '4. Teslimat, Kurulum ve Garanti',
    text: 'Erken çeyiz alımında "garantinin kurulum tarihinde başlama" (bekletme) süresini yazılı öğrendim.',
    note: 'Markaya göre faturadan sonra 3–12 ay bekleme sınırları değişebilir.',
  },
  {
    id: 'gar-kutu',
    group: '4. Teslimat, Kurulum ve Garanti',
    text: 'Tüm büyük cihazların ve özellikle TV’nin kutusunu yetkili servis gelmeden AÇMAYACAĞIM.',
    note: 'Kargo hasarının garantiye girmesi için servis tutanağı kritik önem taşır.',
  },
  {
    id: 'gar-servis-ilkgun',
    group: '4. Teslimat, Kurulum ve Garanti',
    text: 'Kurulumda: buzdolabını dik bekletme, bulaşıkta tuz sertlik ayarı ve TV’de ölü piksel testini yaptırdım.',
    note: 'Otomatik kapı açmalı bulaşık makinesinde tezgah altı buhar bandını mutlaka isteyin.',
  },
  {
    id: 'gar-fatura',
    group: '4. Teslimat, Kurulum ve Garanti',
    text: 'E-faturaları, garanti belgelerini ve servis kurulum fişlerini tek dijital klasörde yedekledim.',
    note: 'İleride olası servis veya tüketici hakem heyeti süreçlerinde fatura ve servis fişi şarttır.',
  },
];
