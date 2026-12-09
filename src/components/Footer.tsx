import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenConsentSettings: () => void;
}

export function Footer({ onNavigate, onOpenConsentSettings }: FooterProps) {
  const { empresa } = siteConfig;
  const currentYear = new Date().getFullYear();

  const nomeDisplay = empresa.nomeFantasia.trim() || 'Locação de Caçambas';
  const cnpjDisplay = empresa.cnpj.trim() || 'A definir antes da publicação';
  const telefoneDisplay =
    empresa.telefoneComercial.trim() || 'Configurar em siteConfig.ts';
  const emailDisplay =
    empresa.emailComercial.trim() || 'Configurar em siteConfig.ts';
  const enderecoDisplay =
    empresa.endereco.trim() || 'Configurar endereço em siteConfig.ts';
  const regioesDisplay =
    empresa.regioesAtendidas.length > 0
      ? empresa.regioesAtendidas.join(', ')
      : 'Configurar cidades e regiões em siteConfig.ts';

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Coluna 1: Identidade */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Locação de caçambas estacionárias para reformas, construção civil,
              limpeza de terrenos e descarte organizado de resíduos com
              atendimento direto pelo WhatsApp.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <p>
                <span className="text-slate-300 font-medium">Empresa:</span>{' '}
                {nomeDisplay}
              </p>
              <p className="tabular-nums">
                <span className="text-slate-300 font-medium">CNPJ:</span>{' '}
                {cnpjDisplay}
              </p>
              <p>
                <span className="text-slate-300 font-medium">Endereço:</span>{' '}
                {enderecoDisplay}
              </p>
            </div>
          </div>

          {/* Coluna 2: Contato e Áreas */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-display text-sm font-bold text-white">
              Contato e Atendimento
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li className="tabular-nums">
                <span className="text-slate-300 font-medium">Telefone:</span>{' '}
                {telefoneDisplay}
              </li>
              <li>
                <span className="text-slate-300 font-medium">E-mail:</span>{' '}
                {empresa.emailComercial.trim() ? (
                  <a
                    href={`mailto:${empresa.emailComercial.trim()}`}
                    className="hover:text-white underline underline-offset-2"
                  >
                    {emailDisplay}
                  </a>
                ) : (
                  emailDisplay
                )}
              </li>
              <li>
                <span className="text-slate-300 font-medium">
                  Regiões atendidas:
                </span>{' '}
                {regioesDisplay}
              </li>
              {empresa.horarioAtendimento.trim() && (
                <li>
                  <span className="text-slate-300 font-medium">Horário:</span>{' '}
                  {empresa.horarioAtendimento.trim()}
                </li>
              )}
            </ul>
          </div>

          {/* Coluna 3: Navegação e Legal */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h3 className="font-display text-sm font-bold text-white">
              Navegação e Termos
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href="/#servicos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#servicos');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Serviços de locação
                </a>
              </li>
              <li>
                <a
                  href="/#como-funciona"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#como-funciona');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Como funciona
                </a>
              </li>
              <li>
                <a
                  href="/politica-de-privacidade"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/politica-de-privacidade');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="/termos-de-uso"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/termos-de-uso');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Termos de Uso
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsentSettings}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Preferências de Cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {currentYear} {nomeDisplay}. Todos os direitos reservados.
          </p>
          <p>
            Orçamentos realizados exclusivamente mediante consulta prévia pelo WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
