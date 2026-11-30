import { useEffect, useState, useCallback } from 'react';
import {
  CONTACT,
  PAGE_META,
  type InquirySubmission,
  toHref,
  type RoutePath,
} from './data/agapeData';
import { DemoBanner } from './components/DemoBanner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { HomePage } from './pages/HomePage';
import { JelovnikPage } from './pages/JelovnikPage';
import { KeteringPage } from './pages/KeteringPage';
import { ProslavePage } from './pages/ProslavePage';
import { SlatkiStoPage } from './pages/SlatkiStoPage';
import { HvalaPage } from './pages/HvalaPage';

function normalizePath(pathname: string): RoutePath {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const withoutBase = base && pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname;
  const clean = withoutBase.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/jelovnik' ||
    clean === '/ketering-mladenovac' ||
    clean === '/proslave' ||
    clean === '/slatki-sto' ||
    clean === '/hvala'
  ) {
    return clean;
  }
  return '/';
}

function loadStoredInquiry(): InquirySubmission | null {
  try {
    const raw = sessionStorage.getItem('agape_last_inquiry');
    return raw ? (JSON.parse(raw) as InquirySubmission) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );
  const [lastInquiry, setLastInquiry] = useState<InquirySubmission | null>(() =>
    loadStoredInquiry(),
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document title, meta description, robots (noindex on /hvala), and JSON-LD schema per route
  useEffect(() => {
    const meta = PAGE_META[currentPath];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);

    let robotsEl = document.querySelector('meta[name="robots"]');
    // Demo verzija se nikad ne indeksira — sajt lokala koji jos nije prihvatio predlog
    // ne sme da se pojavi u pretrazi.
    const isDemo = import.meta.env.VITE_DEMO === 'true';
    if (meta.noindex || isDemo) {
      if (!robotsEl) {
        robotsEl = document.createElement('meta');
        robotsEl.setAttribute('name', 'robots');
        document.head.appendChild(robotsEl);
      }
      robotsEl.setAttribute('content', 'noindex, nofollow');
    } else if (robotsEl) {
      robotsEl.remove();
    }

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', `${window.location.origin}${toHref(currentPath)}`);

    const jsonLdEl = document.getElementById('agape-jsonld');
    if (jsonLdEl && meta.schemaType !== 'None') {
      const origin = window.location.origin;
      const schemaData =
        meta.schemaType === 'Restaurant'
          ? {
              '@context': 'https://schema.org',
              '@type': 'Restaurant',
              name: CONTACT.brandName,
              url: `${origin}/`,
              description: meta.description,
              servesCuisine: ['Srpska kuhinja', 'Ketering', 'Posna trpeza', 'Slatki sto'],
              priceRange: '$$',
              telephone: '+381600911172',
              address: {
                '@type': 'PostalAddress',
                streetAddress: CONTACT.streetAddress,
                addressLocality: CONTACT.city,
                postalCode: CONTACT.postalCode,
                addressCountry: 'RS',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 44.4364,
                longitude: 20.6956,
              },
              sameAs: [CONTACT.facebookUrl, CONTACT.instagramUrl],
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: meta.serviceName ?? meta.title,
              description: meta.description,
              url: `${origin}${currentPath}`,
              areaServed: {
                '@type': 'Place',
                name: 'Mladenovac i okolina',
              },
              provider: {
                '@type': 'Restaurant',
                name: CONTACT.brandName,
                telephone: '+381649100558',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: CONTACT.streetAddress,
                  addressLocality: CONTACT.city,
                  postalCode: CONTACT.postalCode,
                  addressCountry: 'RS',
                },
              },
            };
      jsonLdEl.textContent = JSON.stringify(schemaData);
    }
  }, [currentPath]);

  const navigate = useCallback((path: RoutePath, hash?: string) => {
    const href = toHref(path);
    const targetUrl = hash ? `${href}#${hash}` : href;
    if (normalizePath(window.location.pathname) !== path || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentPath(path);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleInquirySuccess = useCallback(
    (submission: InquirySubmission) => {
      setLastInquiry(submission);
      navigate('/hvala');
    },
    [navigate],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E6] text-[#3D2B1F]">
      <a
        href="#sadrzaj"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#3D2B1F] focus:text-[#FDFBF7] focus:rounded-[4px]"
      >
        Preskoči na glavni sadržaj
      </a>

      <DemoBanner />
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main id="sadrzaj" className="flex-1">
        {currentPath === '/' && (
          <HomePage onNavigate={navigate} onInquirySuccess={handleInquirySuccess} />
        )}
        {currentPath === '/jelovnik' && <JelovnikPage onNavigate={navigate} />}
        {currentPath === '/ketering-mladenovac' && (
          <KeteringPage onNavigate={navigate} onInquirySuccess={handleInquirySuccess} />
        )}
        {currentPath === '/proslave' && (
          <ProslavePage onNavigate={navigate} onInquirySuccess={handleInquirySuccess} />
        )}
        {currentPath === '/slatki-sto' && (
          <SlatkiStoPage onNavigate={navigate} onInquirySuccess={handleInquirySuccess} />
        )}
        {currentPath === '/hvala' && (
          <HvalaPage submission={lastInquiry} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <MobileStickyBar currentPath={currentPath} onNavigate={navigate} />
    </div>
  );
}
