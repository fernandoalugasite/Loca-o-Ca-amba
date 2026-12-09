import { siteConfig } from '../config/siteConfig';

/**
 * Normaliza o número de WhatsApp para somente dígitos e valida comprimento mínimo.
 */
export function getNormalizedWhatsAppNumber(): string {
  return siteConfig.whatsapp.numero.replace(/\D/g, '');
}

/**
 * Verifica se o número de WhatsApp comercial já foi configurado.
 */
export function isWhatsAppConfigured(): boolean {
  const digits = getNormalizedWhatsAppNumber();
  return digits.length >= 10;
}

/**
 * Gera a URL oficial do WhatsApp (wa.me) com mensagem pré-preenchida.
 * Retorna null quando o número ainda não estiver configurado.
 */
export function buildWhatsAppUrl(customContext?: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const digits = getNormalizedWhatsAppNumber();
  const baseMessage = siteConfig.whatsapp.mensagemPadrao.trim();
  const finalMessage = customContext
    ? `${baseMessage} Assunto: ${customContext}.`
    : baseMessage;

  return `https://wa.me/${digits}?text=${encodeURIComponent(finalMessage)}`;
}

/**
 * Formata o número configurado apenas para leitura amigável quando aplicável.
 */
export function getDisplayPhone(): string {
  if (siteConfig.empresa.telefoneComercial.trim()) {
    return siteConfig.empresa.telefoneComercial.trim();
  }
  return '';
}
