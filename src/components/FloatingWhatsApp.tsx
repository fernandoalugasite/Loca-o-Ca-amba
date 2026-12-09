import { WhatsAppAction } from './WhatsAppAction';

interface FloatingWhatsAppProps {
  onPendingConfig: (origem: string) => void;
}

/**
 * Botão flutuante compacto de WhatsApp.
 * Mantém altura reduzida (48px) para respeitar o limite de 15% de área fixa
 * em telas móveis e oferecer toque fácil em qualquer ponto da rolagem.
 */
export function FloatingWhatsApp({ onPendingConfig }: FloatingWhatsAppProps) {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <WhatsAppAction
        origem="botao_flutuante"
        ariaLabel="Solicitar orçamento pelo WhatsApp"
        onPendingConfig={onPendingConfig}
        className="h-12 px-4 sm:px-5 text-sm bg-emerald-700 hover:bg-emerald-800 text-white rounded-full shadow-lg border border-emerald-600/40"
      >
        <span className="hidden sm:inline">Orçamento WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </WhatsAppAction>
    </div>
  );
}
