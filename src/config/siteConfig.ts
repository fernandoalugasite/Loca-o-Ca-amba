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
    numero: '553195988690',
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
      src: '/assets/aistudio/Imagem_do_ChatGPT_15_de_dez._de_2026__18_06_54_5a8ff9a9.png',
      alt: 'Caminhão poliguindaste posicionando caçamba amarela em obra com acompanhamento do operador',
      ilustrativa: false,
    },
    servicos: {
      reformas: {
        src: '/assets/aistudio/Ca_amba_Amarela_em_Frente___Casa-1_ff2ab966.png',
        alt: 'Caçamba amarela estacionária posicionada em frente a residência para reforma',
        ilustrativa: false,
      },
      construcao: {
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_34-4_138d8e56.png',
        alt: 'Caminhão poliguindaste entregando caçamba amarela em canteiro de construção civil',
        ilustrativa: false,
      },
      terrenos: {
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_34-5_b490f389.png',
        alt: 'Caçamba azul estacionária disponível para limpeza de terreno e retirada de resíduos',
        ilustrativa: false,
      },
      entulho: {
        src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_de_Constru__o-2_3a1a586b.png',
        alt: 'Caçamba amarela carregada com entulho de obra e resíduos de alvenaria',
        ilustrativa: false,
      },
      residencialComercial: {
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_33-2_5a4d21f8.png',
        alt: 'Pátio operacional com caçambas estacionárias amarelas e azuis para atendimento residencial e comercial',
        ilustrativa: false,
      },
    },
    galeria: [
      {
        id: 'entrega-obra-1',
        src: '/assets/aistudio/Imagem_do_ChatGPT_15_de_dez._de_2026__18_06_54_5a8ff9a9.png',
        alt: 'Caminhão poliguindaste posicionando caçamba amarela na frente da obra',
        legenda: 'Entrega e posicionamento de caçamba em frente à obra',
        categoria: 'Entrega em Obra',
        ilustrativa: false,
      },
      {
        id: 'entrega-construcao',
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_34-4_138d8e56.png',
        alt: 'Caminhão realizando descarga de caçamba amarela em construção civil',
        legenda: 'Atendimento em canteiro de construção civil com poliguindaste',
        categoria: 'Construção Civil',
        ilustrativa: false,
      },
      {
        id: 'cacamba-residencial',
        src: '/assets/aistudio/Ca_amba_Amarela_em_Frente___Casa-1_ff2ab966.png',
        alt: 'Caçamba amarela posicionada em rua residencial em frente a imóvel',
        legenda: 'Caçamba posicionada com segurança em frente à residência',
        categoria: 'Reforma Residencial',
        ilustrativa: false,
      },
      {
        id: 'descarte-entulho',
        src: '/assets/aistudio/Ca_amba_Amarela_com_Entulho_de_Constru__o-2_3a1a586b.png',
        alt: 'Caçamba amarela com entulho de concreto, tijolos e telhas de reforma',
        legenda: 'Acondicionamento organizado de entulho de reforma e demolição',
        categoria: 'Descarte de Entulho',
        ilustrativa: false,
      },
      {
        id: 'reforma-alvenaria',
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_32-1_bb996e2b.png',
        alt: 'Caçamba amarela em frente a imóvel em reforma com restos de alvenaria',
        legenda: 'Apoio contínuo para remoção de restos de obra e pisos',
        categoria: 'Reforma e Limpeza',
        ilustrativa: false,
      },
      {
        id: 'patio-operacional',
        src: '/assets/aistudio/Imagem_do_ChatGPT_10_de_dez._de_2026__02_46_33-2_5a4d21f8.png',
        alt: 'Pátio operacional com caçambas estacionárias amarelas e azuis empilhadas',
        legenda: 'Pátio operacional com caçambas disponíveis para locação',
        categoria: 'Frota e Equipamentos',
        ilustrativa: false,
      },
    ],
  },
};
