import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface LegalPageProps {
  onBackHome: () => void;
}

function getEnterpriseMeta() {
  const { empresa } = siteConfig;
  return {
    nome: empresa.nomeFantasia.trim() || 'Locação de Caçambas',
    razaoSocial:
      empresa.razaoSocial.trim() || '[Razão social a configurar antes da publicação]',
    cnpj: empresa.cnpj.trim() || '[CNPJ a configurar antes da publicação]',
    email:
      empresa.emailComercial.trim() ||
      '[E-mail comercial a configurar antes da publicação]',
    telefone:
      empresa.telefoneComercial.trim() ||
      '[Telefone comercial a configurar antes da publicação]',
    endereco:
      empresa.endereco.trim() ||
      '[Endereço comercial a configurar antes da publicação]',
    regioes:
      empresa.regioesAtendidas.length > 0
        ? empresa.regioesAtendidas.join(', ')
        : '[Cidades/regiões atendidas a configurar antes da publicação]',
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
          Responsável pelo site: {info.nome} · Atualizada para publicação estática
          em conformidade com a LGPD (Lei nº 13.709/2018).
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Identificação do controlador
            </h2>
            <p>
              Este site institucional e comercial é mantido por{' '}
              <strong>{info.nome}</strong> ({info.razaoSocial}), inscrita sob o
              CNPJ {info.cnpj}, com sede em {info.endereco} e canal de contato
              eletrônico {info.email}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Dados coletados durante a navegação
            </h2>
            <p>
              Esta página não exibe formulários de cadastro e não solicita CPF,
              nome completo, e-mail ou dados bancários diretamente no site.
            </p>
            <p>
              Quando o visitante opta por clicar nos botões de orçamento, é
              redirecionado para o aplicativo WhatsApp, onde informa
              voluntariamente os dados necessários para cotação, disponibilidade
              e agendamento da locação de caçamba (como endereço de entrega e
              tipo de resíduo).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Cookies e ferramentas de medição
            </h2>
            <p>
              Caso o responsável pelo site ative identificadores de medição como
              Google Tag (gtag.js), Google Analytics 4 ou acompanhamento de
              conversões do Google Ads, cookies técnicos e estatísticos poderão
              ser utilizados mediante consentimento do usuário para contabilizar
              acessos e cliques nos botões de contato pelo WhatsApp.
            </p>
            <p>
              O visitante pode aceitar ou recusar cookies opcionais a qualquer
              momento pelo link &ldquo;Preferências de Cookies&rdquo; localizado
              no rodapé desta página.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Compartilhamento e retenção de informações
            </h2>
            <p>
              As informações compartilhadas diretamente pelo WhatsApp são
              utilizadas exclusivamente para atendimento comercial, elaboração de
              orçamento, entrega e retirada das caçambas, além do cumprimento de
              obrigações legais e fiscais aplicáveis ao serviço contratado. Não
              comercializamos dados de visitantes com terceiros.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              5. Direitos do titular e canal de contato
            </h2>
            <p>
              Nos termos da Lei Geral de Proteção de Dados (LGPD), o titular pode
              solicitar confirmação de tratamento, acesso, correção ou exclusão
              de dados tratados em decorrência do atendimento pelo e-mail{' '}
              {info.email} ou telefone {info.telefone}.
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
          Condições gerais de uso do site de apresentação comercial de{' '}
          {info.nome}.
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              1. Objeto do site
            </h2>
            <p>
              Este site tem finalidade exclusivamente informativa e comercial,
              apresentando os serviços de locação de caçambas estacionárias
              oferecidos por <strong>{info.nome}</strong> (CNPJ {info.cnpj}) e
              disponibilizando acesso direto ao atendimento via WhatsApp.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              2. Orçamentos e condições comerciais
            </h2>
            <p>
              O site não realiza cobranças automáticas e não garante preços ou
              disponibilidade imediata sem consulta prévia. Valores, prazos de
              permanência, horários de entrega e retirada e regiões cobertas (
              {info.regioes}) são definidos diretamente no orçamento realizado
              pelo WhatsApp.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              3. Uso adequado das caçambas
            </h2>
            <p>
              Na contratação efetiva do serviço, o contratante compromete-se a
              respeitar o limite de capacidade da caçamba, as orientações sobre
              materiais permitidos para descarte e eventuais normas municipais de
              estacionamento e trânsito aplicáveis ao local da obra.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              4. Conteúdo visual e propriedade intelectual
            </h2>
            <p>
              As fotografias exibidas na fase de apresentação podem incluir
              imagens ilustrativas até a substituição pelas imagens reais da
              empresa. Textos, layout e elementos gráficos não podem ser
              reproduzidos sem autorização.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-950">
              5. Contato empresarial
            </h2>
            <p>
              Dúvidas sobre estes Termos de Uso podem ser encaminhadas para{' '}
              {info.email} ou pelo telefone {info.telefone}, com atendimento
              vinculado ao endereço {info.endereco}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
