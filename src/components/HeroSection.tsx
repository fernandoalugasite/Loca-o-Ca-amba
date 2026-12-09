import { ArrowDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppAction } from './WhatsAppAction';

interface HeroSectionProps {
  onPendingConfig: (origem: string) => void;
  onScrollToServices: () => void;
}

const HIGHLIGHTS = [
  {
    code: '01',
    title: 'Reformas e Obras',
    detail: 'Atendimento para imóveis residenciais, comerciais e construtoras.',
  },
  {
    code: '02',
    title: 'Descarte Organizado',
    detail: 'Acondicionamento adequado de entulho e resíduos de construção.',
  },
  {
    code: '03',
    title: 'Contato Direto',
    detail: 'Orçamento sem formulários longos, direto pelo WhatsApp.',
  },
  {
    code: '04',
    title: 'Entrega e Retirada',
    detail: 'Agendamento alinhado diretamente conforme o cronograma da sua obra.',
  },
];

export function HeroSection({
  onPendingConfig,
  onScrollToServices,
}: HeroSectionProps) {
  const { regioesAtendidas } = siteConfig.empresa;
  const regionLabel =
    regioesAtendidas.length > 0
      ? `Atendimento em ${regioesAtendidas.join(', ')}`
      : siteConfig.seo.regiaoPrincipal
      ? `Atendimento em ${siteConfig.seo.regiaoPrincipal}${
          siteConfig.seo.estadoUf ? ` - ${siteConfig.seo.estadoUf}` : ''
        }`
      : 'Soluções para obras, reformas e limpeza de terrenos';

  return (
    <section className="bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
          {/* Coluna Editorial Principal */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-amber-400 tracking-wide mb-4">
              {regionLabel}
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(1.75rem,5vw,3.5rem)] leading-[1.08] mb-5">
              Aluguel de Caçambas para Sua Obra ou Reforma
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              Caçambas estacionárias para descarte organizado de entulho em obras
              residenciais, comerciais, construção civil e limpeza de terrenos.
              Solicite seu orçamento diretamente com a empresa pelo WhatsApp.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <WhatsAppAction
                origem="banner_principal"
                onPendingConfig={onPendingConfig}
                className="w-full sm:w-auto px-4 sm:px-6 py-3.5 sm:py-4 text-sm sm:text-base bg-emerald-600 hover:bg-emerald-500 text-white rounded-md shadow-sm"
              >
                Solicitar Orçamento pelo WhatsApp
              </WhatsAppAction>

              <button
                type="button"
                onClick={onScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-md transition-colors sm:whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver tipos de locação</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Coluna Visual */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col">
            <figure className="relative w-full aspect-[4/3] lg:h-full lg:min-h-[420px] rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
              <SafeImage
                src={siteConfig.midia.hero.src}
                alt={siteConfig.midia.hero.alt}
                priority
                fallbackTitle="Locação de Caçambas Estacionárias"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none"
              />
              {siteConfig.midia.hero.ilustrativa && (
                <figcaption className="absolute bottom-3 left-3 right-3 text-xs text-slate-200/90">
                  Imagem ilustrativa da operação de entrega e posicionamento de caçamba.
                </figcaption>
              )}
            </figure>
          </div>
        </div>

        {/* Faixa de Destaques Operacionais (4 colunas) */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.code} className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tabular-nums">
                <span>{item.code}.</span>
                <span className="text-white font-display text-sm font-bold">
                  {item.title}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
