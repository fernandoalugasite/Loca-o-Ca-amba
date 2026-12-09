import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
}

/**
 * Logo exclusiva provisória em SVG geométrico para locação de caçambas.
 * Substituída automaticamente caso `siteConfig.identidadeVisual.logoUrl` seja preenchido.
 */
export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const customLogo = siteConfig.identidadeVisual.logoUrl.trim();
  const brandName = siteConfig.empresa.nomeFantasia.trim() || 'Locação de Caçambas';

  if (customLogo) {
    return (
      <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 max-w-full">
        <img
          src={customLogo}
          alt={siteConfig.identidadeVisual.logoAlt || brandName}
          className="h-7 sm:h-8 w-auto object-contain shrink-0"
          referrerPolicy="no-referrer"
        />
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight truncate ${
            variant === 'light' ? 'text-white' : 'text-slate-900'
          }`}
        >
          {brandName}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 max-w-full">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="6"
          className={variant === 'light' ? 'fill-slate-800 stroke-slate-700' : 'fill-slate-900 stroke-slate-900'}
          strokeWidth="1.5"
        />
        {/* Silhueta geométrica de caçamba estacionária trapezoidal */}
        <path
          d="M7 13H29L25.5 25H10.5L7 13Z"
          className="fill-amber-500"
        />
        <path
          d="M6 11.5H30"
          stroke="#F8FAFC"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12.5 17H23.5"
          stroke="#0F172A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight truncate ${
          variant === 'light' ? 'text-white' : 'text-slate-900'
        }`}
      >
        {brandName}
      </span>
    </span>
  );
}
