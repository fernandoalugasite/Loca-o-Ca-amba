import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppAction } from './WhatsAppAction';

interface HeaderProps {
  onNavigate: (path: string, hash?: string) => void;
  onPendingConfig: (origem: string) => void;
}

const NAV_ITEMS = [
  { label: 'Serviços', hash: '#servicos' },
  { label: 'Vantagens', hash: '#vantagens' },
  { label: 'Como funciona', hash: '#como-funciona' },
  { label: 'Galeria', hash: '#galeria' },
  { label: 'Dúvidas', hash: '#faq' },
];

export function Header({ onNavigate, onPendingConfig }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (hash: string) => {
    setMobileMenuOpen(false);
    onNavigate('/', hash);
  };

  return (
    <header className="w-full bg-white/95 backdrop-blur-sm border-b border-slate-200 md:sticky md:top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 min-w-0">
        {/* Zona 1: Marca em linha única com proteção contra estouro em telas estreitas */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('/');
          }}
          className="min-w-0 flex items-center focus-visible:outline-amber-500 rounded-md"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Zona 2: Links de navegação concisos em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.hash}
              href={`/${item.hash}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.hash);
              }}
              className="hover:text-slate-950 hover:underline underline-offset-4 decoration-amber-500 decoration-2 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: 1 ação principal + gatilho mobile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <WhatsAppAction
            origem="cabecalho"
            showIcon={false}
            onPendingConfig={onPendingConfig}
            className="hidden sm:inline-flex px-4 py-2.5 text-sm bg-emerald-700 hover:bg-emerald-800 text-white rounded-md shadow-xs"
          >
            Solicitar orçamento
          </WhatsAppAction>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Adaptado */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`/${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.hash);
                }}
                className="px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100 sm:hidden">
            <WhatsAppAction
              origem="menu_mobile"
              onPendingConfig={() => {
                setMobileMenuOpen(false);
                onPendingConfig('menu_mobile');
              }}
              className="w-full px-4 py-3 text-base bg-emerald-700 hover:bg-emerald-800 text-white rounded-md"
            >
              Solicitar orçamento
            </WhatsAppAction>
          </div>
        </div>
      )}
    </header>
  );
}
