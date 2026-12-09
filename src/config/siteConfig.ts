/**
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO EMPRESARIAL E SEO
 * ---------------------------------------------------------------------------
 * Edite apenas este arquivo para personalizar o site com os dados reais
 * da sua empresa antes da publicação na Cloudflare Pages.
 *
 * Todas as alterações refletem automaticamente no cabeçalho, rodapé, botões
 * de WhatsApp, SEO, páginas legais e integrações de rastreamento.
 */

export interface GaleriaFotoConfig {
  id: string;
  src: string;
  alt: string;
  legenda: string;
  categoria: string;
  ilustrativa: boolean;
}

export interface SiteConfig {
  empresa: {
    /** Nome fantasia exibido em todo o site. Padrão provisório: "Locação de Caçambas" */
    nomeFantasia: string;
    /** Razão social completa (opcional na exibição pública, útil nos termos legais) */
    razaoSocial: string;
    /** CNPJ formatado. Ex.: "00.000.000/0001-00". Deixe vazio enquanto não configurado */
    cnpj: string;
    /** Telefone comercial para exibição. Ex.: "(11) 3000-0000" */
    telefoneComercial: string;
    /** E-mail comercial para contato e páginas legais */
    emailComercial: string;
    /** Endereço comercial ou pátio operacional */
    endereco: string;
    /** Horário de atendimento informado ao cliente */
    horarioAtendimento: string;
    /** Lista de cidades ou regiões atendidas. Ex.: ["São Paulo", "Guarulhos"] */
    regioesAtendidas: string[];
  };
  whatsapp: {
    /**
     * Número do WhatsApp apenas com dígitos no formato DDI + DDD + Número.
     * Exemplo Brasil: "5511999999999"
     * Enquanto vazio, o site exibirá um aviso de configuração pendente
     * em vez de redirecionar para números aleatórios.
     */
    numero: string;
    /** Mensagem padrão preenchida automaticamente ao abrir o WhatsApp */
    mensagemPadrao: string;
  };
  identidadeVisual: {
    /** URL ou caminho da logo definitiva (PNG/SVG/WebP). Vazio = usa logo exclusiva provisória */
    logoUrl: string;
    /** Texto alternativo para a logo definitiva */
    logoAlt: string;
  };
  seo: {
    /** Título principal da página (recomendado: 30 a 60 caracteres) */
    titulo: string;
    /** Descrição para buscadores (recomendado: 120 a 160 caracteres) */
    descricao: string;
    /** Cidade ou região principal para personalização futura de SEO local */
    regiaoPrincipal: string;
    /** Sigla do estado (UF) para personalização futura de SEO local */
    estadoUf: string;
    /** URL definitiva do site publicado (ex.: "https://suaempresa.com.br") */
    urlSite: string;
  };
  rastreamento: {
    /** ID principal da Google Tag (gtag.js), ex.: "G-XXXXXXXXXX" ou "AW-XXXXXXXXXX" */
    googleTagId: string;
    /** ID da conta Google Ads para conversão, ex.: "AW-XXXXXXXXXX" */
    googleAdsId: string;
    /** Rótulo de conversão do Google Ads para clique no WhatsApp */
    googleAdsConversionLabel: string;
    /** ID de medição do Google Analytics 4, ex.: "G-XXXXXXXXXX" */
    googleAnalyticsId: string;
    /** Exibir aviso de consentimento LGPD quando houver tags ativas configuradas */
    exigirConsentimentoCookies: boolean;
  };
  midia: {
    hero: {
      src: string;
      alt: string;
      ilustrativa: boolean;
    };
    servicos: {
      reformas: { src: string; alt: string; ilustrativa: boolean };
      construcao: { src: string; alt: string; ilustrativa: boolean };
      terrenos: { src: string; alt: string; ilustrativa: boolean };
      entulho: { src: string; alt: string; ilustrativa: boolean };
      residencialComercial: { src: string; alt: string; ilustrativa: boolean };
    };
    galeria: GaleriaFotoConfig[];
  };
}

export const siteConfig: SiteConfig = {
  empresa: {
    nomeFantasia: 'Locação de Caçambas',
    razaoSocial: '',
    cnpj: '',
    telefoneComercial: '',
    emailComercial: '',
    endereco: '',
    horarioAtendimento: '',
    regioesAtendidas: [],
  },
  whatsapp: {
    numero: '',
    mensagemPadrao: 'Olá! Gostaria de solicitar um orçamento para aluguel de caçamba.',
  },
  identidadeVisual: {
    logoUrl: '',
    logoAlt: 'Logo Locação de Caçambas',
  },
  seo: {
    titulo: 'Locação de Caçambas | Aluguel de Caçambas para Obra ou Reforma',
    descricao:
      'Aluguel de caçambas estacionárias para reformas, construção civil, limpeza de terrenos e descarte de entulho. Solicite seu orçamento pelo WhatsApp.',
    regiaoPrincipal: '',
    estadoUf: '',
    urlSite: '',
  },
  rastreamento: {
    googleTagId: '',
    googleAdsId: '',
    googleAdsConversionLabel: '',
    googleAnalyticsId: '',
    exigirConsentimentoCookies: true,
  },
  midia: {
    hero: {
      src: '/src/assets/images/hero_cacamba_obra_1796795119888.jpg',
      alt: 'Caminhão poliguindaste posicionando caçamba estacionária de entulho em obra residencial',
      ilustrativa: true,
    },
    servicos: {
      reformas: {
        src: '/src/assets/images/servico_reforma_residencial_1796795119500.jpg',
        alt: 'Caçamba estacionária posicionada em frente a imóvel em reforma residencial',
        ilustrativa: true,
      },
      construcao: {
        src: '/src/assets/images/servico_construcao_civil_1796795119247.jpg',
        alt: 'Caçambas estacionárias organizadas em canteiro de obras da construção civil',
        ilustrativa: true,
      },
      terrenos: {
        src: '/src/assets/images/servico_limpeza_terreno_1796795120382.jpg',
        alt: 'Caçamba instalada em terreno urbano para limpeza e preparo de área',
        ilustrativa: true,
      },
      entulho: {
        src: '/src/assets/images/servico_retirada_caminhao_1796795120521.jpg',
        alt: 'Caminhão realizando içamento hidráulico de caçamba de entulho para retirada',
        ilustrativa: true,
      },
      residencialComercial: {
        src: '/src/assets/images/galeria_frota_cacambas_1796795121306.jpg',
        alt: 'Pátio organizado com caçambas estacionárias para atendimento residencial e comercial',
        ilustrativa: true,
      },
    },
    galeria: [
      {
        id: 'operacao-entrega',
        src: '/src/assets/images/hero_cacamba_obra_1796795119888.jpg',
        alt: 'Caminhão posicionando caçamba estacionária em obra residencial',
        legenda: 'Entrega e posicionamento de caçamba estacionária em obra',
        categoria: 'Entrega em Obra',
        ilustrativa: true,
      },
      {
        id: 'reforma-urbana',
        src: '/src/assets/images/servico_reforma_residencial_1796795119500.jpg',
        alt: 'Caçamba para descarte de resíduos de reforma residencial',
        legenda: 'Apoio organizado para reformas residenciais e pequenas demolições',
        categoria: 'Reforma Residencial',
        ilustrativa: true,
      },
      {
        id: 'canteiro-civil',
        src: '/src/assets/images/servico_construcao_civil_1796795119247.jpg',
        alt: 'Conjunto de caçambas em canteiro de construção civil',
        legenda: 'Caçambas dedicadas para canteiros de construção civil',
        categoria: 'Construção Civil',
        ilustrativa: true,
      },
      {
        id: 'limpeza-area',
        src: '/src/assets/images/servico_limpeza_terreno_1796795120382.jpg',
        alt: 'Caçamba posicionada para limpeza de terreno e remoção de resíduos',
        legenda: 'Solução prática para limpeza de terrenos e preparação de lotes',
        categoria: 'Limpeza de Terreno',
        ilustrativa: true,
      },
      {
        id: 'retirada-poliguindaste',
        src: '/src/assets/images/servico_retirada_caminhao_1796795120521.jpg',
        alt: 'Caminhão poliguindaste recolhendo caçamba carregada com entulho',
        legenda: 'Içamento e retirada programada com equipamento poliguindaste',
        categoria: 'Retirada Programada',
        ilustrativa: true,
      },
      {
        id: 'patio-equipamentos',
        src: '/src/assets/images/galeria_frota_cacambas_1796795121306.jpg',
        alt: 'Caçambas estacionárias organizadas no pátio operacional',
        legenda: 'Equipamentos preparados para atendimento residencial e comercial',
        categoria: 'Frota e Equipamentos',
        ilustrativa: true,
      },
    ],
  },
};
