import { useEffect, useState } from 'react';
import { AdvantagesSection } from './components/AdvantagesSection';
import { ConsentBanner } from './components/ConsentBanner';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PrivacyPolicyPage, TermsOfUsePage } from './components/LegalPages';
import { PendingConfigModal } from './components/PendingConfigModal';
import { ServicesSection } from './components/ServicesSection';
import { siteConfig } from './config/siteConfig';
import {
  ConsentStatus,
  getStoredConsent,
  initializeGoogleTags,
  syncSeoHead,
} from './utils/analytics';

type RoutePath = '/' | '/politica-de-privacidade' | '/termos-de-uso';

function resolveRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/politica-de-privacidade') return '/politica-de-privacidade';
  if (clean === '/termos-de-uso') return '/termos-de-uso';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    resolveRoute(window.location.pathname)
  );
  const [pendingModal, setPendingModal] = useState<{
    open: boolean;
    origem: string;
  }>({ open: false, origem: '' });

  const [consentStatus, setConsentStatus] = useState<ConsentStatus>(() =>
    getStoredConsent()
  );
  const [consentModalOpen, setConsentModalOpen] = useState(false);

  useEffect(() => {
    initializeGoogleTags();

    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const brandName =
      siteConfig.empresa.nomeFantasia.trim() || 'Locação de Caçambas';

    if (route === '/politica-de-privacidade') {
      syncSeoHead(
        `Política de Privacidade | ${brandName}`,
        `Consulte a Política de Privacidade e proteção de dados de ${brandName}.`
      );
    } else if (route === '/termos-de-uso') {
      syncSeoHead(
        `Termos de Uso | ${brandName}`,
        `Consulte os Termos de Uso dos canais digitais de ${brandName}.`
      );
    } else {
      syncSeoHead();
    }
  }, [route]);

  const handleNavigate = (targetPath: string, hash?: string) => {
    const normalized = resolveRoute(targetPath);
    const fullUrl = hash ? `${normalized}${hash}` : normalized;

    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', fullUrl);
      setRoute(normalized);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePendingWhatsApp = (origem: string) => {
    setPendingModal({ open: true, origem });
  };

  const handleScrollToServices = () => {
    const el = document.getElementById('servicos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-slate-50 text-slate-900">
      <Header
        onNavigate={handleNavigate}
        onPendingConfig={handlePendingWhatsApp}
      />

      {route === '/' && (
        <main className="flex-1 w-full min-w-0">
          <HeroSection
            onPendingConfig={handlePendingWhatsApp}
            onScrollToServices={handleScrollToServices}
          />
          <ServicesSection onPendingConfig={handlePendingWhatsApp} />
          <AdvantagesSection onPendingConfig={handlePendingWhatsApp} />
          <HowItWorksSection onPendingConfig={handlePendingWhatsApp} />
          <GallerySection />
          <FaqSection />
          <FinalCtaSection onPendingConfig={handlePendingWhatsApp} />
        </main>
      )}

      {route === '/politica-de-privacidade' && (
        <div className="flex-1">
          <PrivacyPolicyPage onBackHome={() => handleNavigate('/')} />
        </div>
      )}

      {route === '/termos-de-uso' && (
        <div className="flex-1">
          <TermsOfUsePage onBackHome={() => handleNavigate('/')} />
        </div>
      )}

      <Footer
        onNavigate={handleNavigate}
        onOpenConsentSettings={() => setConsentModalOpen(true)}
      />

      <FloatingWhatsApp onPendingConfig={handlePendingWhatsApp} />

      <PendingConfigModal
        open={pendingModal.open}
        origem={pendingModal.origem}
        onClose={() => setPendingModal({ open: false, origem: '' })}
      />

      <ConsentBanner
        forceOpen={consentModalOpen}
        consentStatus={consentStatus}
        onConsentChange={setConsentStatus}
        onCloseManual={() => setConsentModalOpen(false)}
        onOpenPrivacy={() => handleNavigate('/politica-de-privacidade')}
      />
    </div>
  );
}
