import { WhatsAppAction } from './WhatsAppAction';

interface HowItWorksSectionProps {
  onPendingConfig: (origem: string) => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Solicite seu orçamento pelo WhatsApp',
    description:
      'Clique em qualquer botão da página para iniciar uma conversa direta pelo WhatsApp, sem cadastros ou formulários complexos.',
  },
  {
    number: '02',
    title: 'Informe o local e a necessidade da locação',
    description:
      'Compartilhe o endereço de entrega, o tipo de obra ou reforma e os materiais previstos para descarte.',
  },
  {
    number: '03',
    title: 'Combine a disponibilidade, a entrega e a retirada com a empresa',
    description:
      'Alinhe os detalhes comerciais, o prazo de permanência e os horários de colocação e recolhimento da caçamba.',
  },
];

export function HowItWorksSection({ onPendingConfig }: HowItWorksSectionProps) {
  return (
    <section id="como-funciona" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Passo a passo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Como funciona o aluguel de caçamba
            </h2>
          </div>

          <WhatsAppAction
            origem="como_funciona"
            onPendingConfig={onPendingConfig}
            className="w-full md:w-auto px-5 py-3 text-sm bg-emerald-700 hover:bg-emerald-800 text-white rounded-md"
          >
            Iniciar atendimento no WhatsApp
          </WhatsAppAction>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="p-7 rounded-lg border border-slate-200 bg-slate-50 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-slate-900 text-amber-400 font-display font-bold text-base tabular-nums mb-5">
                  {step.number}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
