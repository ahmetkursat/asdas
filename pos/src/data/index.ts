import { dishwasherData } from './dishwasher';
import { refrigeratorData } from './refrigerator';
import { builtinData } from './builtin';
import { dryerData } from './dryer';
import { tvData } from './tv';
import { glossaryTerms } from './glossary';
import { checklistItems } from './checklist';
import type { CategoryData, CategoryId, FaqItem, PriorityLevel } from '../types/guide';

export const categories: CategoryData[] = [
  dishwasherData,
  refrigeratorData,
  builtinData,
  dryerData,
  tvData,
];

export const categoryMap: Record<CategoryId, CategoryData> = {
  'bulasik-makinesi': dishwasherData,
  buzdolabi: refrigeratorData,
  'ankastre-set': builtinData,
  'kurutma-makinesi': dryerData,
  televizyon: tvData,
};

export function getPriorityCounts(features: { priority: PriorityLevel }[]) {
  const counts = { SART: 0, OLSA_IYI: 0, GEREKSIZ: 0 };
  for (const f of features) {
    counts[f.priority] += 1;
  }
  return counts;
}

export function getGlobalStats() {
  const totalFeatures = categories.reduce((sum, c) => sum + c.features.length, 0);
  const totalComparisons = categories.reduce((sum, c) => sum + c.comparisons.length, 0);
  const totalFaqs = categories.reduce((sum, c) => sum + c.faqs.length, 0) + homeFaqs.length;
  const allFeatures = categories.flatMap((c) => c.features);
  const priorityCounts = getPriorityCounts(allFeatures);

  return {
    totalCategories: categories.length,
    totalFeatures,
    totalComparisons,
    totalGlossary: glossaryTerms.length,
    totalChecklist: checklistItems.length,
    totalTools: 8,
    totalFaqs,
    priorityCounts,
  };
}

export const homeFaqs: FaqItem[] = [
  {
    question: 'Çeyiz beyaz eşyalarını düğünden ne kadar önce almak mantıklıdır?',
    answer:
      'Genellikle düğünden 3–6 ay önce kampanya dönemlerini (Kasım–Aralık yıl sonu, bahar çeyiz kampanyaları) takip ederek almak fiyat avantajı sağlar. Ancak satın almadan önce seçtiğiniz markanın "fatura sonrası ne kadar süre ücretsiz bekletip kurulum tarihinde garanti başlattığını" mutlaka yazılı teyit edin.',
    relatedHash: '#liste',
    relatedLabel: 'Çeyiz Kontrol Listesini incele',
  },
  {
    question: 'Tüm beyaz eşyaları aynı markadan çeyiz paketi olarak almak zorunlu mu?',
    answer:
      'Hayır, zorunlu değildir. Çeyiz paketleri toplamda %10–15 indirim ve tek servis muhatabı avantajı sunar; ancak örneğin televizyonu veya ankastre davlumbazı teknik olarak daha güçlü bulduğunuz farklı bir markadan almak çoğu zaman daha verimli olur.',
    relatedHash: '#araclar/butce',
    relatedLabel: 'Bütçe Planlayıcı ile dağılımı hesapla',
  },
  {
    question: 'Yeni A–G enerji etiketinde D veya E sınıfı ürün almak hata mıdır?',
    answer:
      'Hayır. Mart 2021 (ve kurutma makinelerinde Temmuz 2025) itibarıyla eski A+++ sistemi kaldırılıp ölçek çok zorlaştırıldığı için kaliteli pek çok bulaşık, buzdolabı ve kurutma makinesi yeni sistemde C, D veya E sınıfındadır. Karar verirken harften çok etiketteki gerçek kWh tüketimine ve fiyat farkının amortisman süresine bakın.',
    relatedHash: '#sozluk',
    relatedLabel: 'A–G Enerji Etiketi açıklamasını oku',
  },
  {
    question: '2026–2027 elektrik tarifeleri beyaz eşya seçimini nasıl etkiliyor?',
    answer:
      'EPDK’nın 2026 kademeli konut tarifesinde aylık 240 kWh üstü tüketim belirgin biçimde daha pahalıdır ve 1 Ocak 2027’de destekli yıllık SKTT sınırı 3.000 kWh’e düşmektedir. Bu nedenle özellikle 24 saat çalışan buzdolabında inverter + C/D sınıfı, kurutmada ise ısı pompalı teknoloji seçmek uzun vadede faturanızı ciddi korur.',
    relatedHash: '#araclar/isi-pompasi',
    relatedLabel: 'Isı Pompası Tasarruf Hesaplayıcıyı aç',
  },
  {
    question: 'Bu sitede neden belirli marka ve model numarası önerilmiyor?',
    answer:
      'Beyaz eşya ve TV modelleri Türkiye pazarında her 6–12 ayda bir kod değiştirir ve fiyatlar mağazadan mağazaya hızla oynar. ÇeyizPusula bağımsız bir rehberdir; size tek bir modeli dayatmak yerine mağazada etikete bakıp doğru seçimi kendiniz yapmanızı sağlayacak objektif kriterleri verir.',
    relatedHash: '#araclar/sihirbaz',
    relatedLabel: 'Bana Hangisi Uygun sihirbazını başlat',
  },
  {
    question: 'Ankastre mutfak ve beyaz eşya için önce hangisine karar vermeliyim?',
    answer:
      'Önce evinizin mevcut ölçülerini (buzdolabı nişi, fırın/ocak boşluğu, banyo kule alanı, salon TV mesafesi) çıkarın. Özellikle ankastre mutfak yenileniyorsa mermer ve dolap kestirmeden önce seçtiğiniz fırın ve ocağın resmi montaj föyünü mutlaka marangozla paylaşın.',
    relatedHash: '#araclar/ankastre-olcu',
    relatedLabel: 'Ankastre Ölçü Kontrol Aracını dene',
  },
];

export interface SearchHit {
  type: 'kategori' | 'ozellik' | 'karsilastirma' | 'sozluk' | 'arac';
  title: string;
  subtitle: string;
  hash: string;
  featureId?: string;
}

export function searchSite(query: string): SearchHit[] {
  const q = query.trim().toLocaleLowerCase('tr-TR');
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];

  for (const cat of categories) {
    if (
      cat.shortTitle.toLocaleLowerCase('tr-TR').includes(q) ||
      cat.h1.toLocaleLowerCase('tr-TR').includes(q) ||
      cat.menuDescription.toLocaleLowerCase('tr-TR').includes(q)
    ) {
      hits.push({
        type: 'kategori',
        title: cat.shortTitle,
        subtitle: cat.menuDescription,
        hash: `#${cat.id}`,
      });
    }

    for (const f of cat.features) {
      if (
        f.name.toLocaleLowerCase('tr-TR').includes(q) ||
        f.whatIsIt.toLocaleLowerCase('tr-TR').includes(q) ||
        f.practicalDifference.toLocaleLowerCase('tr-TR').includes(q)
      ) {
        hits.push({
          type: 'ozellik',
          title: f.name,
          subtitle: `${cat.shortTitle} · ${f.priority === 'SART' ? 'Şart' : f.priority === 'OLSA_IYI' ? 'Olsa İyi' : 'Gereksiz Olabilir'}`,
          hash: `#${cat.id}`,
          featureId: f.id,
        });
      }
    }

    for (const comp of cat.comparisons) {
      if (
        comp.title.toLocaleLowerCase('tr-TR').includes(q) ||
        comp.conclusion.toLocaleLowerCase('tr-TR').includes(q)
      ) {
        hits.push({
          type: 'karsilastirma',
          title: comp.title,
          subtitle: `${cat.shortTitle} Karşılaştırma Tablosu`,
          hash: `#${cat.id}`,
        });
      }
    }
  }

  for (const g of glossaryTerms) {
    if (
      g.term.toLocaleLowerCase('tr-TR').includes(q) ||
      g.shortDef.toLocaleLowerCase('tr-TR').includes(q)
    ) {
      hits.push({
        type: 'sozluk',
        title: g.term,
        subtitle: g.shortDef,
        hash: '#sozluk',
      });
    }
  }

  const tools = [
    { title: 'Bana Hangisi Uygun? Sihirbazı', desc: '4-5 soruyla kişisel özellik listesi', hash: '#araclar/sihirbaz' },
    { title: 'TV Mesafe Hesaplayıcı', desc: 'Oturma mesafesine göre ideal inç', hash: '#araclar/tv-mesafe' },
    { title: 'Yan Yana Karşılaştırma Aracı', desc: 'İki teknolojiyi tablo ile kıyasla', hash: '#araclar/karsilastir' },
    { title: 'Isı Pompası Geri Ödeme Hesaplayıcı', desc: '2026 kWh tarifesiyle yıllık tasarruf', hash: '#araclar/isi-pompasi' },
    { title: 'Ankastre Ölçü Kontrol Aracı', desc: 'Fırın, ocak ve davlumbaz niş testi', hash: '#araclar/ankastre-olcu' },
    { title: 'Çeyiz Bütçe Planlayıcı', desc: 'Kategori bazlı TL ve yüzde dağılımı', hash: '#araclar/butce' },
    { title: 'Çeyiz Kontrol Listesi', desc: 'İşaretlenebilir ve yazdırılabilir liste', hash: '#liste' },
  ];

  for (const t of tools) {
    if (
      t.title.toLocaleLowerCase('tr-TR').includes(q) ||
      t.desc.toLocaleLowerCase('tr-TR').includes(q)
    ) {
      hits.push({
        type: 'arac',
        title: t.title,
        subtitle: t.desc,
        hash: t.hash,
      });
    }
  }

  return hits.slice(0, 14);
}
