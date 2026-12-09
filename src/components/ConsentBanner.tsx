import { ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  ConsentStatus,
  hasTrackingConfigured,
  saveConsent,
} from '../utils/analytics';

interface ConsentBannerProps {
  forceOpen: boolean;
  consentStatus: ConsentStatus;
  onConsentChange: (status: ConsentStatus) => void;
  onCloseManual: () => void;
  onOpenPrivacy: () => void;
}

/**
 * Controle de privacidade e consentimento LGPD para ferramentas de medição
 * (Google Tag / Analytics / Google Ads).
 * Só abre automaticamente quando há tags reais configuradas em siteConfig
 * e o visitante ainda não registrou sua escolha.
 */
export function ConsentBanner({
  forceOpen,
  consentStatus,
  onConsentChange,
  onCloseManual,
  onOpenPrivacy,
}: ConsentBannerProps) {
  const trackingActive = hasTrackingConfigured();
  const shouldAutoShow =
    trackingActive &&
    siteConfig.rastreamento.exigirConsentimentoCookies &&
    consentStatus === 'unset';

  if (!forceOpen && !shouldAutoShow) {
    return null;
  }

  const handleAccept = () => {
    saveConsent('granted');
    onConsentChange('granted');
    onCloseManual();
  };

  const handleDecline = () => {
    saveConsent('denied');
    onConsentChange('denied');
    onCloseManual();
  };

  return (
    <aside
      aria-label="Preferências de privacidade e cookies"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-white border border-slate-300 rounded-lg shadow-xl p-4 text-slate-800"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-950">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
          <span>Preferências de Cookies e Medição</span>
        </div>
        {forceOpen && (
          <button
            type="button"
            onClick={onCloseManual}
            aria-label="Fechar preferências de cookies"
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="text-xs text-slate-600 leading-relaxed mb-3">
        {trackingActive
          ? 'Utilizamos cookies essenciais e, mediante seu consentimento, tags de medição de desempenho e campanhas para contabilizar cliques nos botões de WhatsApp.'
          : 'Nenhuma tag de rastreamento externa está ativa no momento. Você já pode definir sua preferência para futuras ativações conforme nossa '}
        <button
          type="button"
          onClick={() => {
            onCloseManual();
            onOpenPrivacy();
          }}
          className="text-slate-900 underline underline-offset-2 font-medium cursor-pointer"
        >
          Política de Privacidade
        </button>
        {!trackingActive && '.'}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 px-3 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          Aceitar medição
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="flex-1 px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          Recusar opcionais
        </button>
      </div>
    </aside>
  );
}
