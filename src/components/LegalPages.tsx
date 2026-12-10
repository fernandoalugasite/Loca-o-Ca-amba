import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface LegalPageProps {
  onBackHome: () => void;
}

function getEnterpriseMeta() {
  const { empresa } = siteConfig;
  return {
    nome: empresa.nomeFantasia.trim() || 'Locação de Caçambas',
    razaoSocial: empresa.razaoSocial.trim(),
    cnpj: empresa.cnpj.trim(),
    email: empresa.emailComercial.trim() || 'contato@cacambaentulho.com',
    endereco: empresa.endereco.trim(),
    regioes:
      empresa.regioesAtendidas.length > 0
        ? empresa.regioesAtendidas.join(', ')
        : '',
  };
}

export function PrivacyPolicyPage({ onBackHome }: LegalPageProps) {
  const info = getEnterpriseMeta();

  return (
    <main className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar para a página inicial</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-3">
          Política de Privacidade
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Controlador: {info.nome}
          {info.cnpj ? ` · CNPJ ${info.cnpj}` : ''} · Em conformidade com a Lei
          Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Identificação do responsável
            </h2>
            <p>
              Este site institucional e comercial é mantido por{' '}
              <strong>{info.nome}</strong>
              {info.razaoSocial ? ` (${info.razaoSocial})` : ''}
              {info.cnpj ? `, inscrita sob o CNPJ ${info.cnpj}` : ''}
              {info.endereco ? `, com sede em ${info.endereco}` : ''}, com canal
              oficial de contato eletrônico pelo e-mail{' '}
              <a
                href={`mailto:${info.email}`}
                className="text-slate-950 underline underline-offset-2 font-medium"
              >
                {info.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Dados coletados durante a navegação
            </h2>
            <p>
              Esta página não possui formulários de cadastro e não solicita CPF,
              RG, senha, endereço residencial ou dados financeiros diretamente no
              site.
            </p>
            <p>
              Quando o visitante escolhe clicar nos botões de orçamento, é
              direcionado para o aplicativo WhatsApp, onde informa por iniciativa
              própria os dados necessários para cotação, consulta de
              disponibilidade e agendamento da locação de caçamba (como local de
              entrega e tipo de material a ser descartado).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Cookies, tags e ferramentas de medição
            </h2>
            <p>
              Utilizamos tecnologias de medição e gerenciamento de tags (como
              Google Tag Manager / Google Ads / Google Analytics, quando ativos)
              para compreender o acesso às páginas e contabilizar cliques nos
              botões de contato pelo WhatsApp.
            </p>
            <p>
              O visitante pode aceitar ou recusar cookies opcionais de medição a
              qualquer momento pelo link &ldquo;Preferências de Cookies&rdquo;
              disponível no rodapé do site, bem como gerenciar cookies
              diretamente nas configurações do seu navegador.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Uso, compartilhamento e retenção das informações
            </h2>
            <p>
              As informações compartilhadas diretamente pelo usuário durante o
              atendimento via WhatsApp ou e-mail são utilizadas exclusivamente
              para elaboração de orçamentos, execução da entrega e retirada de
              caçambas e cumprimento de obrigações legais e fiscais aplicáveis ao
              serviço contratado. Não vendemos nem comercializamos dados pessoais
              com terceiros.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              5. Direitos do titular e canal de atendimento
            </h2>
            <p>
              Nos termos da Lei Geral de Proteção de Dados (LGPD), o titular pode
              solicitar confirmação de tratamento, acesso, correção ou exclusão
              de dados pessoais tratados em decorrência do atendimento pelo
              e-mail{' '}
              <a
                href={`mailto:${info.email}`}
                className="text-slate-950 underline underline-offset-2 font-medium"
              >
                {info.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export function TermsOfUsePage({ onBackHome }: LegalPageProps) {
  const info = getEnterpriseMeta();

  return (
    <main className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar para a página inicial</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-3">
          Termos de Uso
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Condições gerais de utilização do site comercial de {info.nome}
          {info.cnpj ? ` · CNPJ ${info.cnpj}` : ''}.
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Objeto do site
            </h2>
            <p>
              Este site tem finalidade informativa e comercial, apresentando os
              serviços de locação de caçambas estacionárias oferecidos por{' '}
              <strong>{info.nome}</strong>
              {info.cnpj ? ` (CNPJ ${info.cnpj})` : ''} e facilitando o contato
              direto para solicitação de orçamento pelo WhatsApp.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Orçamentos, disponibilidade e contratação
            </h2>
            <p>
              O site não realiza cobranças online e não estabelece preços fixos
              automáticos. Valores, disponibilidade operacional, prazos de
              permanência, horários de entrega e retirada
              {info.regioes ? ` nas áreas atendidas (${info.regioes})` : ''} são
              combinados diretamente no atendimento via WhatsApp antes da
              confirmação do serviço.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Regras de utilização das caçambas
            </h2>
            <p>
              Ao contratar a locação, o cliente compromete-se a respeitar o
              limite de volume e peso da caçamba, não descartar materiais
              proibidos ou perigosos (como resíduos químicos, hospitalares ou
              lixo doméstico) e observar as normas municipais aplicáveis ao local
              de posicionamento.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Conteúdo e propriedade intelectual
            </h2>
            <p>
              As fotografias exibidas têm finalidade demonstrativa dos serviços e
              equipamentos de locação. Textos, identidade visual, códigos e
              elementos gráficos deste site pertencem aos seus respectivos
              titulares e não podem ser copiados sem autorização prévia.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              5. Canal de contato e suporte
            </h2>
            <p>
              Para esclarecimentos sobre estes Termos de Uso ou solicitações
              relacionadas ao site, entre em contato pelo e-mail{' '}
              <a
                href={`mailto:${info.email}`}
                className="text-slate-950 underline underline-offset-2 font-medium"
              >
                {info.email}
              </a>
              {info.endereco ? ` (endereço comercial: ${info.endereco})` : ''}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
