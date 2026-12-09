import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppAction } from './WhatsAppAction';

interface ServicesSectionProps {
  onPendingConfig: (origem: string) => void;
}

export function ServicesSection({ onPendingConfig }: ServicesSectionProps) {
  const { servicos } = siteConfig.midia;

  const serviceList = [
    {
      id: 'reformas',
      index: '01',
      title: 'Aluguel de caçambas para reformas',
      description:
        'Solução prática para remoção de pisos, azulejos, alvenaria, gesso e entulho gerado em reformas de casas, apartamentos e salas comerciais.',
      image: servicos.reformas,
      featured: true,
    },
    {
      id: 'construcao',
      index: '02',
      title: 'Caçambas para construção civil',
      description:
        'Atendimento estruturado para canteiros de obras, empreiteiras e construções em andamento que precisam de organização contínua dos resíduos.',
      image: servicos.construcao,
      featured: true,
    },
    {
      id: 'terrenos',
      index: '03',
      title: 'Caçambas para limpeza de terrenos',
      description:
        'Ideal para limpeza de lotes, remoção de restos de obra, terra ensacada e resíduos acumulados antes do início de novos projetos.',
      image: servicos.terrenos,
      featured: false,
    },
    {
      id: 'entulho',
      index: '04',
      title: 'Caçambas para descarte de entulho',
      description:
        'Acondicionamento seguro de restos de demolição, concreto, tijolos e materiais de obra sem ocupar calçadas ou áreas internas desnecessariamente.',
      image: servicos.entulho,
      featured: false,
    },
    {
      id: 'residencial-comercial',
      index: '05',
      title: 'Locação para serviços residenciais e comerciais',
      description:
        'Opções flexíveis para proprietários, síndicos, lojistas e empresas que necessitam de retirada programada conforme a demanda do imóvel.',
      image: servicos.residencialComercial,
      featured: false,
    },
  ];

  return (
    <section id="servicos" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-amber-700 mb-2">
            Modalidades de locação
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4">
            Caçambas para cada etapa da sua obra ou limpeza
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Escolha a opção mais adequada para sua necessidade e converse
            diretamente pelo WhatsApp para consultar disponibilidade e condições.
          </p>
        </div>

        {/* Grade assimétrica: 2 destaques no topo + 3 modalidades abaixo */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {serviceList.map((service) => (
            <article
              key={service.id}
              className={`bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300 ${
                service.featured ? 'md:col-span-3' : 'md:col-span-2'
              }`}
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                  <SafeImage
                    src={service.image.src}
                    alt={service.image.alt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6">
                  <div className="text-xs font-semibold text-amber-700 tabular-nums mb-2">
                    {service.index}. Serviço
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-950 mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <WhatsAppAction
                  origem={`servico_${service.id}`}
                  assunto={service.title}
                  onPendingConfig={onPendingConfig}
                  className="w-full px-4 py-3 text-sm bg-emerald-700 hover:bg-emerald-800 text-white rounded-md"
                >
                  Solicitar orçamento
                </WhatsAppAction>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
