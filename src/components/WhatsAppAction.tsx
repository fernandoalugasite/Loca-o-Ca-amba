import { MessageCircle } from 'lucide-react';
import { ReactNode } from 'react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

interface WhatsAppActionProps {
  origem: string;
  assunto?: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  onPendingConfig: (origem: string) => void;
  ariaLabel?: string;
}

/**
 * Botão/link unificado de conversão para WhatsApp.
 * Se o número estiver configurado em siteConfig, abre o link oficial wa.me.
 * Caso contrário, aciona o aviso de configuração pendente sem redirecionar
 * para números aleatórios.
 */
export function WhatsAppAction({
  origem,
  assunto,
  children,
  className = '',
  showIcon = true,
  onPendingConfig,
  ariaLabel,
}: WhatsAppActionProps) {
  const url = buildWhatsAppUrl(assunto);

  const baseClasses =
    'inline-flex items-center justify-center gap-2 max-w-full text-center leading-snug sm:whitespace-nowrap font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500';

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        onClick={() => trackWhatsAppClick(origem)}
        className={`${baseClasses} ${className}`}
      >
        {showIcon && <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => onPendingConfig(origem)}
      className={`${baseClasses} ${className}`}
    >
      {showIcon && <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
