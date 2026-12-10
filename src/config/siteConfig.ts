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
    cnpj: '15.337.703/0001-87',
    telefoneComercial: '',
    emailComercial: 'contato@cacambaentulho.com',
    endereco: '',
    horarioAtendimento: '',
    regioesAtendidas: [],
  },
  whatsapp: {
    numero: '553190982099',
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
    googleTagId: 'GTM-5S6946Z4',
    googleAdsId: '',
    googleAdsConversionLabel: '',
    googleAnalyticsId: '',
    exigirConsentimentoCookies: false,
  },
  midia: {
    hero: {
      src: '/assets/aistudio/Opera__o_de_Ca_amba_em_Rua_Residencial_daebc943.png',
      alt: 'Caminhão poliguindaste posicionando caçamba amarela em rua residencial durante obra',
      ilustrativa: false,
    },
    servicos: {
      reformas: {
        src: '/assets/aistudio/Opera__o_de_Ca_amba_em_Rua_Residencial_daebc943.png',
        alt: 'Operação de entrega e posicionamento de caçamba em rua residencial para reforma',
        ilustrativa: false,
      },
      construcao: {
        src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_de_Constru__o_4d344db4.png',
        alt: 'Caçamba amarela estacionária carregada com entulho de construção civil e alvenaria',
        ilustrativa: false,
      },
      terrenos: {
        src: '/assets/aistudio/P_tio_industrial_de_ca_ambas_amarelas_d2bcf9a6.png',
        alt: 'Pátio operacional com caçambas amarelas prontas para atendimento e limpeza de terrenos',
        ilustrativa: false,
      },
      entulho: {
        src: '/assets/aistudio/Caminh_o_de_Ca_ambas_para_Entulho_99c1b3d3.png',
        alt: 'Caminhão transportando caçamba amarela para retirada e descarte de entulho',
        ilustrativa: false,
      },
      residencialComercial: {
        src: '/assets/aistudio/P_tio_industrial_de_ca_ambas_amarelas_d2bcf9a6.png',
        alt: 'Conjunto de caçambas amarelas organizadas para locação residencial e comercial',
        ilustrativa: false,
      },
    },
    galeria: [
      {
        id: 'operacao-residencial',
        src: '/assets/aistudio/Opera__o_de_Ca_amba_em_Rua_Residencial_daebc943.png',
        alt: 'Caminhão poliguindaste com operador posicionando caçamba amarela em obra residencial',
        legenda: 'Entrega e posicionamento de caçamba em rua residencial',
        categoria: 'Entrega em Obra',
        ilustrativa: false,
      },
      {
        id: 'transporte-caminhao',
        src: '/assets/aistudio/Caminh_o_de_Ca_ambas_para_Entulho_99c1b3d3.png',
        alt: 'Caminhão equipado com poliguindaste transportando caçamba de entulho',
        legenda: 'Caminhão poliguindaste preparado para entrega e retirada',
        categoria: 'Transporte e Retirada',
        ilustrativa: false,
      },
      {
        id: 'cacamba-entulho',
        src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_de_Constru__o_4d344db4.png',
        alt: 'Caçamba amarela estacionária com resíduos de reforma e construção',
        legenda: 'Caçamba estacionária para descarte de entulho de obra e reforma',
        categoria: 'Descarte de Entulho',
        ilustrativa: false,
      },
      {
        id: 'patio-frota',
        src: '/assets/aistudio/P_tio_industrial_de_ca_ambas_amarelas_d2bcf9a6.png',
        alt: 'Pátio com diversas caçambas amarelas estacionárias disponíveis para locação',
        legenda: 'Pátio operacional com caçambas disponíveis para atendimento',
        categoria: 'Frota e Equipamentos',
        ilustrativa: false,
      },
    ],
  },
};
