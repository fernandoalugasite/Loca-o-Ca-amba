import { siteConfig } from '../config/siteConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_STORAGE_KEY = 'locacao_cacambas_cookie_consent';
export type ConsentStatus = 'granted' | 'denied' | 'unset';

/**
 * Verifica se existe ao menos um identificador real de rastreamento configurado.
 */
export function hasTrackingConfigured(): boolean {
  const { googleTagId, googleAdsId, googleAnalyticsId } = siteConfig.rastreamento;
  return Boolean(
    googleTagId.trim() || googleAdsId.trim() || googleAnalyticsId.trim()
  );
}

/**
 * Lê o consentimento armazenado localmente pelo visitante.
 */
export function getStoredConsent(): ConsentStatus {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted' || val === 'denied') {
      return val;
    }
    return 'unset';
  } catch {
    return 'unset';
  }
}

/**
 * Salva a escolha de consentimento do visitante e inicializa tags se concedido.
 */
export function saveConsent(status: 'granted' | 'denied'): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignora falhas de storage em modo privado restrito
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
      analytics_storage: status,
    });
  }

  if (status === 'granted') {
    initializeGoogleTags();
  }
}

let tagsInitialized = false;

/**
 * Carrega dinamicamente o script gtag.js apenas se houver IDs reais configurados
 * e respeitando a preferência de consentimento quando ativada.
 */
export function initializeGoogleTags(): void {
  if (typeof window === 'undefined' || tagsInitialized) return;
  if (!hasTrackingConfigured()) return;

  const {
    googleTagId,
    googleAdsId,
    googleAnalyticsId,
    exigirConsentimentoCookies,
  } = siteConfig.rastreamento;

  const consent = getStoredConsent();
  if (exigirConsentimentoCookies && consent === 'denied') {
    return;
  }

  const primaryId =
    googleTagId.trim() || googleAnalyticsId.trim() || googleAdsId.trim();
  if (!primaryId) return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  if (exigirConsentimentoCookies && consent !== 'granted') {
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
    });
  }

  if (googleAnalyticsId.trim()) {
    window.gtag('config', googleAnalyticsId.trim(), {
      send_page_view: true,
    });
  }

  if (googleAdsId.trim() && googleAdsId.trim() !== googleAnalyticsId.trim()) {
    window.gtag('config', googleAdsId.trim());
  }

  const isGtmId = primaryId.toUpperCase().startsWith('GTM-');

  if (isGtmId) {
    const existingGtm = document.querySelector(
      `script[src*="googletagmanager.com/gtm.js"]`
    );
    if (!existingGtm) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(
        primaryId
      )}`;
      document.head.appendChild(script);
    }
  } else {
    window.gtag('js', new Date());
    if (
      googleTagId.trim() &&
      googleTagId.trim() !== googleAnalyticsId.trim() &&
      googleTagId.trim() !== googleAdsId.trim()
    ) {
      window.gtag('config', googleTagId.trim());
    }

    const existingScript = document.querySelector(
      `script[src*="googletagmanager.com/gtag/js"]`
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
        primaryId
      )}`;
      document.head.appendChild(script);
    }
  }

  tagsInitialized = true;
}

/**
 * Evento específico para medir cliques intencionais nos botões de WhatsApp.
 * Nunca dispara automaticamente no carregamento da página.
 */
export function trackWhatsAppClick(buttonLocation: string): void {
  if (typeof window === 'undefined') return;

  const { googleAdsId, googleAdsConversionLabel, exigirConsentimentoCookies } =
    siteConfig.rastreamento;
  const consent = getStoredConsent();

  if (exigirConsentimentoCookies && consent === 'denied') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_click',
    event_category: 'conversion',
    button_location: buttonLocation,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', {
      event_category: 'conversion',
      event_label: buttonLocation,
      transport_type: 'beacon',
    });

    if (googleAdsId.trim() && googleAdsConversionLabel.trim()) {
      window.gtag('event', 'conversion', {
        send_to: `${googleAdsId.trim()}/${googleAdsConversionLabel.trim()}`,
        event_label: buttonLocation,
      });
    }
  }
}

/**
 * Atualiza metadados de SEO dinamicamente conforme siteConfig e rota ativa.
 */
export function syncSeoHead(routeTitle?: string, routeDescription?: string): void {
  if (typeof document === 'undefined') return;

  const baseTitle = siteConfig.seo.regiaoPrincipal
    ? `${siteConfig.empresa.nomeFantasia} em ${siteConfig.seo.regiaoPrincipal}${
        siteConfig.seo.estadoUf ? ` - ${siteConfig.seo.estadoUf}` : ''
      } | Aluguel de Caçambas`
    : siteConfig.seo.titulo;

  const finalTitle = routeTitle || baseTitle;
  const finalDescription = routeDescription || siteConfig.seo.descricao;

  document.title = finalTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', finalDescription);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', finalTitle);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', finalDescription);

  const ogSite = document.querySelector('meta[property="og:site_name"]');
  if (ogSite) ogSite.setAttribute('content', siteConfig.empresa.nomeFantasia);

  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', finalTitle);

  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', finalDescription);
}
