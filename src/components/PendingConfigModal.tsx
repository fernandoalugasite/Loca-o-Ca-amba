import { Check, Copy, Settings, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface PendingConfigModalProps {
  open: boolean;
  origem: string;
  onClose: () => void;
}

/**
 * Aviso exibido apenas quando o número de WhatsApp ainda não foi configurado.
 * Evita redirecionamento para números aleatórios ou fictícios durante a edição.
 */
export function PendingConfigModal({
  open,
  origem,
  onClose,
}: PendingConfigModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.whatsapp.mensagemPadrao);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sem ação extra caso a área de transferência esteja restrita
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pending-whatsapp-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-lg w-full bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <h2
              id="pending-whatsapp-title"
              className="font-display text-base font-bold"
            >
              WhatsApp pendente de configuração
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
          <p>
            Este botão (<strong>{origem}</strong>) já está funcional e pronto
            para abrir o atendimento pelo WhatsApp assim que o número comercial
            da empresa for informado.
          </p>

          <div className="p-4 rounded-md bg-slate-50 border border-slate-200 space-y-2">
            <p className="font-semibold text-slate-900">
              Onde configurar antes da publicação:
            </p>
            <p className="text-slate-600">
              Abra o arquivo{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-900 text-xs">
                src/config/siteConfig.ts
              </code>{' '}
              e preencha o campo{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-900 text-xs">
                whatsapp.numero
              </code>{' '}
              no formato DDI + DDD + número (ex.:{' '}
              <span className="tabular-nums font-medium">5511999999999</span>).
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-500">
              Mensagem automática configurada:
            </span>
            <div className="flex items-center justify-between gap-3 p-3 rounded-md bg-slate-100 border border-slate-200 text-xs text-slate-800">
              <span>{siteConfig.whatsapp.mensagemPadrao}</span>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-white border border-slate-300 text-slate-700 hover:text-slate-950 font-medium shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
