import {
  ClipboardCheck,
  Layers,
  MessageSquare,
  Recycle,
  SlidersHorizontal,
} from 'lucide-react';
import { WhatsAppAction } from './WhatsAppAction';

interface AdvantagesSectionProps {
  onPendingConfig: (origem: string) => void;
}

const ADVANTAGES = [
  {
    icon: ClipboardCheck,
    title: 'Praticidade na contratação',
    description:
      'Processo objetivo desde o primeiro contato, sem burocracia excessiva ou preenchimento de cadastros extensos.',
  },
  {
    icon: MessageSquare,
    title: 'Facilidade para solicitar orçamento',
    description:
      'Você informa o endereço, o tipo de resíduo e a previsão de uso em poucos segundos para receber atendimento.',
  },
  {
    icon: Layers,
    title: 'Soluções para diferentes necessidades',
    description:
      'Atendimento flexível para pequenas reformas residenciais, limpeza de terrenos e demandas contínuas de construção civil.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Atendimento pelo WhatsApp',
    description:
      'Comunicação direta pelo celular para tirar dúvidas, confirmar disponibilidade e alinhar os detalhes da locação.',
  },
  {
    icon: Recycle,
    title: 'Organização do descarte de resíduos',
    description:
      'Mantém o canteiro de obras ou o imóvel mais limpo e organizado, concentrando o entulho em um único ponto adequado.',
  },
];

export function AdvantagesSection({ onPendingConfig }: AdvantagesSectionProps) {
  return (
    <section id="vantagens" className="py-16 lg:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Cabeçalho lateral fixo */}
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm font-semibold text-amber-400">
              Por que contratar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Estrutura pensada para facilitar a sua obra
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Contrate a locação de caçambas com comunicação transparente e
              alinhamento direto sobre prazos, entrega e retirada.
            </p>
            <div className="pt-2">
              <WhatsAppAction
                origem="secao_vantagens"
                onPendingConfig={onPendingConfig}
                className="w-full sm:w-auto px-5 py-3.5 text-sm bg-emerald-600 hover:bg-emerald-500 text-white rounded-md"
              >
                Consultar disponibilidade
              </WhatsAppAction>
            </div>
          </div>

          {/* Lista estruturada de vantagens */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`p-6 rounded-lg border border-slate-800 bg-slate-950/60 ${
                    idx === ADVANTAGES.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
