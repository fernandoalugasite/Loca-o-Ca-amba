import { WhatsAppAction } from './WhatsAppAction';

interface FinalCtaSectionProps {
  onPendingConfig: (origem: string) => void;
}

export function FinalCtaSection({ onPendingConfig }: FinalCtaSectionProps) {
  return (
    <section className="py-16 lg:py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-amber-400 mb-3">
          Orçamento direto
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
          Precisando de uma caçamba para sua obra?
        </h2>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Fale agora pelo WhatsApp, informe o endereço da entrega e consulte a
          disponibilidade de caçambas para a sua reforma, construção ou limpeza.
        </p>

        <WhatsAppAction
          origem="chamada_final"
          onPendingConfig={onPendingConfig}
          className="w-full sm:w-auto px-5 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-md shadow-sm"
        >
          SOLICITAR ORÇAMENTO NO WHATSAPP
        </WhatsAppAction>
      </div>
    </section>
  );
}
