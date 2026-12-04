import { useCallback, useEffect, useState } from 'react';
import { categoryMap, homeFaqs } from './data';
import type { CategoryId, FaqItem, RouteId } from './types/guide';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CategoryPage } from './components/CategoryPage';
import { ToolsPage } from './components/ToolsPage';
import { GlossaryPage } from './components/GlossaryPage';
import { ChecklistPage } from './components/ChecklistPage';

const VALID_ROUTES: RouteId[] = [
  'ana-sayfa',
  'bulasik-makinesi',
  'buzdolabi',
  'ankastre-set',
  'kurutma-makinesi',
  'televizyon',
  'araclar',
  'sozluk',
  'liste',
];

function parseHash(rawHash: string): { route: RouteId; subParam?: string } {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { route: 'ana-sayfa' };
  const [head, sub] = cleaned.split('/');
  if (VALID_ROUTES.includes(head as RouteId)) {
    return { route: head as RouteId, subParam: sub };
  }
  return { route: 'ana-sayfa' };
}

function updateMetaAndFaqJsonLd(title: string, description: string, faqs: FaqItem[]) {
  document.title = title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const scriptId = 'ceyizpusula-faq-jsonld';
  const existing = document.getElementById(scriptId);
  if (faqs.length > 0) {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    };
    const script = existing ?? document.createElement('script');
    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(ld);
    if (!existing) document.head.appendChild(script);
  } else if (existing) {
    existing.remove();
  }
}

export default function App() {
  const [parsed, setParsed] = useState(() => parseHash(window.location.hash));
  const [highlightFeatureId, setHighlightFeatureId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      setParsed(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('ceyizpusula-theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((hash: string, featureId?: string) => {
    setHighlightFeatureId(featureId ?? null);
    if (window.location.hash === hash) {
      setParsed(parseHash(hash));
      if (!featureId) window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = hash;
    }
  }, []);

  // Sync document.title, meta description, OG tags, and FAQPage JSON-LD per route
  useEffect(() => {
    const { route } = parsed;
    if (route === 'ana-sayfa') {
      updateMetaAndFaqJsonLd(
        'ÇeyizPusula — 2026 Bağımsız Çeyiz ve Beyaz Eşya Rehberi',
        'Çeyiz için beyaz eşya, ankastre set ve TV alacak çiftlere özel bağımsız rehber. Özellik analizleri, karşılaştırma tabloları ve interaktif hesaplayıcılar.',
        homeFaqs
      );
    } else if (route in categoryMap) {
      const cat = categoryMap[route as CategoryId];
      updateMetaAndFaqJsonLd(cat.seoTitle, cat.seoDescription, cat.faqs);
    } else if (route === 'araclar') {
      updateMetaAndFaqJsonLd(
        'Çeyiz Hesaplama Araçları ve Sihirbaz 2026 | ÇeyizPusula',
        'Bana Hangisi Uygun sihirbazı, TV mesafe hesaplayıcı, ısı pompası geri ödeme, ankastre ölçü kontrolü ve çeyiz bütçe planlayıcı.',
        []
      );
    } else if (route === 'sozluk') {
      updateMetaAndFaqJsonLd(
        'Beyaz Eşya ve TV Terimleri Sözlüğü (A–Z) | ÇeyizPusula',
        'No Frost, Dual Cooling, Zeolit, Local Dimming, HDMI 2.1, SN-T, SKTT ve tüm beyaz eşya terimlerinin günlük benzetmelerle sade açıklamaları.',
        []
      );
    } else if (route === 'liste') {
      updateMetaAndFaqJsonLd(
        'Çeyiz Beyaz Eşya Kontrol Listesi (Yazdırılabilir) | ÇeyizPusula',
        'Mağazaya gitmeden önce ölçü, altyapı, enerji etiketi ve garanti adımlarını işaretleyip yazdırabileceğiniz çeyiz kontrol listesi.',
        []
      );
    }
  }, [parsed]);

  const isCategory = parsed.route in categoryMap;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeRoute={parsed.route}
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 pt-7 sm:pt-10 pb-8">
        {parsed.route === 'ana-sayfa' && <HomePage />}
        {isCategory && (
          <CategoryPage
            data={categoryMap[parsed.route as CategoryId]}
            highlightFeatureId={highlightFeatureId}
          />
        )}
        {parsed.route === 'araclar' && (
          <ToolsPage initialTool={parsed.subParam} onNavigate={handleNavigate} />
        )}
        {parsed.route === 'sozluk' && <GlossaryPage />}
        {parsed.route === 'liste' && <ChecklistPage />}
      </main>

      <Footer />
    </div>
  );
}
