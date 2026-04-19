export type Language = 'pt' | 'en';

export interface Translations {
  navbar: {
    home: string;
    ecosystem: string;
    infrastructure: string;
    investment: string;
    impact: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle1: string;
    subtitle2: string;
    description: string;
    institutionalBtn: string;
    investorsBtn: string;
  };
  executiveSummary: {
    title1: string;
    title2: string;
    stores: string;
    abl: string;
    revenue: string;
  };
  concept: {
    title1: string;
    title2: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    exploreBtn: string;
  };
  ecosystem: {
    title: string;
    subtitle: string;
    items: {
      olympics: {
        title: string;
        description: string;
      };
      snooker: {
        title: string;
        description: string;
      };
      leagues: {
        title: string;
        description: string;
      };
      media: {
        title: string;
        description: string;
      };
      tennis: {
        title: string;
        description: string;
      };
      monetization: {
        title: string;
        description: string;
      };
    };
  };
  infrastructure: {
    title: string;
    subtitle: string;
    items: {
      hotel: string;
      casino: string;
      waterpark: string;
      retail: string;
      university: string;
      executive: string;
      airport: string;
      residential: string;
      agro: string;
      hospital: string;
      logistics: string;
      airline: string;
      bank: string;
      solar: string;
      pool: string;
      shopping: string;
      golf: string;
      luxury: string;
    };
    metrics: {
      hotel: string;
      casino: string;
      waterpark: string;
      retail: string;
      university: string;
      executive: string;
      airport: string;
      residential: string;
      agro: string;
      hospital: string;
      logistics: string;
      airline: string;
      bank: string;
      solar: string;
      pool: string;
      shopping: string;
      golf: string;
      luxury: string;
    };
  };
  impact: {
    title: string;
    subtitle: string;
    metrics: {
      users: {
        number: string;
        label: string;
        sublabel: string;
      };
      events: {
        number: string;
        label: string;
        sublabel: string;
      };
      radius: {
        number: string;
        label: string;
        sublabel: string;
      };
      jobs: {
        number: string;
        label: string;
        sublabel: string;
      };
      circulation: {
        number: string;
        label: string;
        sublabel: string;
      };
      tax: {
        number: string;
        label: string;
        sublabel: string;
      };
    };
    quote: string;
    quoteHighlight: string;
  };
  investment: {
    title: string;
    subtitle: string;
    totalInvestment: string;
    revenueYear1: string;
    netProfit: string;
    netProfitDesc: string;
    opex: string;
    opexDesc: string;
    returnTitle: string;
    returnDesc: string;
    memoBtn: string;
  };
  validation: {
    title: string;
    subtitle: string;
    legal: {
      title: string;
      description: string;
    };
    model: {
      title: string;
      description: string;
    };
    global: {
      title: string;
      description: string;
    };
    execution: {
      title: string;
      description: string;
    };
    quote: string;
    quoteHighlight: string;
    quoteAuthor: string;
    corporateTitle: string;
    holding: string;
    bank: string;
    jurisdiction: string;
  };
  contact: {
    title: string;
    subtitle: string;
    leadership: string;
    ceo: string;
    cofounder: string;
    phone: string;
    email: string;
    mainEmail: string;
    institutional: string;
    sendProposal: string;
    fullName: string;
    namePlaceholder: string;
    company: string;
    companyPlaceholder: string;
    corporateEmail: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    sendBtn: string;
    footer: string;
  };
}

export const translations: Record<Language, Translations> = {
  pt: {
    navbar: {
      home: 'Home',
      ecosystem: 'Ecossistema',
      infrastructure: 'Infraestrutura',
      investment: 'Investimento',
      impact: 'Impacto',
      contact: 'Contato',
    },
    hero: {
      title: 'SUPREMUSPORTS AAA+',
      subtitle1: 'O Ecossistema Que Redefine Luxo,',
      subtitle2: 'Entretenimento e Negócios',
      description: 'Para aqueles que exigem mais do que exclusividade, exigem grandeza.',
      institutionalBtn: 'Apresentação Institucional',
      investorsBtn: 'Falar com Investidores',
    },
    executiveSummary: {
      title1: 'Uma Plataforma Global.',
      title2: 'Um Novo Paradigma Econômico.',
      stores: 'Lojas Integradas',
      abl: 'ABL (Área Bruta Locável)',
      revenue: 'Receita Anual Estimada do Shopping',
    },
    concept: {
      title1: 'Não é só um shopping. Não é uma incorporadora.',
      title2: 'É uma Plataforma de Negócios Global.',
      paragraph1: 'A SUPREMUSPORTS opera sob a Tese de Plataforma de Werner, modelo econômico que integra múltiplos verticais de negócios em ecossistema autossustentável.',
      paragraph2: 'Diferente de modelos tradicionais, gera valor exponencial através da sinergia entre entretenimento, infraestrutura e operações comerciais.',
      paragraph3: 'O resultado: um sistema que multiplica valor através de efeitos de rede, criando barreiras de entrada intransponíveis.',
      exploreBtn: 'Explorar o Ecossistema',
    },
    ecosystem: {
      title: 'Ecossistema Global Integrado',
      subtitle: 'Uma arquitetura de negócios que combina entretenimento esportivo de elite com infraestrutura comercial de classe mundial.',
      items: {
        olympics: {
          title: 'Esportes Olímpicos Indoor',
          description: 'Infraestrutura de padrão internacional para modalidades olímpicas indoor com tecnologia de ponta.',
        },
        snooker: {
          title: 'Snooker Internacional',
          description: 'Campeonatos profissionais 52 semanas por ano com transmissão global e prêmios milionários.',
        },
        leagues: {
          title: 'Ligas Proprietárias',
          description: 'Ligas esportivas exclusivas com modelos de monetização disruptivos e direitos proprietários.',
        },
        media: {
          title: 'Direitos Globais de Mídia',
          description: 'Distribuição internacional de conteúdo com parcerias estratégicas em mais de 180 países.',
        },
        tennis: {
          title: 'Tênis Multi-Categoria',
          description: 'Torneios desde Sub-17 até Masters com infraestrutura premium e calendário internacional.',
        },
        monetization: {
          title: 'Monetização Internacional',
          description: 'Múltiplos canais de receita, ticketing, mídia, patrocínio, licensing e merchandising.',
        },
      },
    },
    infrastructure: {
      title: 'Portfólio de Infraestrutura',
      subtitle: 'Uma constelação de empreendimentos integrados que estabelecem novo padrão global de excelência.',
      items: {
        hotel: 'Hotel Resort & Club',
        casino: 'Cassino Vkny Club',
        waterpark: 'Mega Parque Aquático',
        retail: 'Centro Ultra Luxo',
        university: 'Faculdade Global Fkny',
        executive: 'Centro Executivo',
        airport: 'Aeroporto SKNY',
        residential: 'Condomínio A+',
        agro: 'Dkny Agroplat',
        hospital: 'Hospital Regional',
        logistics: 'Centro Logístico',
        airline: 'TKNY Airlines',
        bank: 'AKNY Bank Global',
        solar: 'Fazenda Solar',
        pool: 'Piscina Olímpica',
        shopping: 'Shopping Master Plan',
        golf: 'Campo de Golfe',
        luxury: 'Centro Comercial de Ultra-Luxo Para Bilionários e Milionários',
        tennis: 'Quadra de Tênis',
      },
      metrics: {
        hotel: '6.862 Aptos',
        casino: 'Premium Gaming',
        waterpark: 'Classe Mundial',
        retail: 'AAA+ Retail',
        university: 'Ensino Superior',
        executive: 'Convenções',
        airport: 'Executivo',
        residential: 'Residencial',
        agro: 'Agronegócio',
        hospital: 'Saúde AAA',
        logistics: 'Ceasinha',
        airline: 'Turismo',
        bank: 'Banking',
        solar: '500MW ESG',
        pool: 'Padrão Olímpico',
        shopping: 'Ultra Luxo',
        golf: 'Championship',
        luxury: 'Retail Center',
        tennis: 'Premium Sports',
      },
    },
    impact: {
      title: 'Escala e Impacto',
      subtitle: 'Números que redefinem o conceito de magnitude no entretenimento global.',
      metrics: {
        users: {
          number: '324 Milhões',
          label: 'Usuários por Ano',
          sublabel: 'Tráfego Anual Projetado',
        },
        events: {
          number: '90 Eventos',
          label: 'Simultâneos por Dia',
          sublabel: 'Operação Contínua',
        },
        radius: {
          number: 'Raio 500km',
          label: 'Impacto Regional',
          sublabel: 'Zona de Influência',
        },
        jobs: {
          number: '2,2 Milhões',
          label: 'Empregos',
          sublabel: 'Diretos e Indiretos',
        },
        circulation: {
          number: 'US$ 10B',
          label: 'Circulação Salarial',
          sublabel: 'Impacto Econômico Anual',
        },
        tax: {
          number: 'US$ 5,8B',
          label: 'Arrecadação Fiscal',
          sublabel: 'Contribuição Tributária',
        },
      },
      quote: '"Um ecossistema que não apenas participa da economia global, ',
      quoteHighlight: 'ele a redefine',
    },
    investment: {
      title: 'Uma Oportunidade Bilionária Estruturada',
      subtitle: 'Retornos exponenciais sustentados por fundamentos econômicos sólidos e modelo de negócios comprovadamente escalável.',
      totalInvestment: 'Investimento Total',
      revenueYear1: 'Receita Ano 1',
      netProfit: 'Lucro Líquido Projetado',
      netProfitDesc: 'Margem líquida de 70% sobre receita bruta',
      opex: 'Despesas Operacionais',
      opexDesc: 'Eficiência operacional através de automação e escala',
      returnTitle: 'Estrutura de Retorno Diferenciada',
      returnDesc: 'Múltiplos canais de receita recorrente garantem previsibilidade e crescimento sustentável. Um modelo de negócios que combina resiliência com crescimento exponencial.',
      memoBtn: 'Receber Memorando Confidencial',
    },
    validation: {
      title: 'Validação Estratégica',
      subtitle: 'Fundamentos que sustentam a excelência e garantem execução impecável.',
      legal: {
        title: 'Estrutura Jurídica Sólida',
        description: 'Operação sob jurisdição neutra com governança corporativa de padrão internacional. Estrutura legal blindada e compliance total com regulamentações globais.',
      },
      model: {
        title: 'Modelo Proprietário Disruptivo',
        description: 'A Tese de Plataforma de Werner estabelece barreiras de entrada intransponíveis através de propriedade intelectual e efeitos de rede exponenciais.',
      },
      global: {
        title: 'Alcance Global Comprovado',
        description: 'Parcerias estratégicas em mais de 180 países, infraestrutura de mídia internacional e capacidade de distribuição sem precedentes no mercado.',
      },
      execution: {
        title: 'Execução de Classe Mundial',
        description: 'Time executivo com histórico comprovado em megaprojetos internacionais. Metodologia de execução baseada em padrões AAA+ globais.',
      },
      quote: '"Não construímos apenas infraestrutura. ',
      quoteHighlight: 'Construímos o futuro do entretenimento global.',
      quoteAuthor: 'Amauri Tomaz, CEO & Founder Partner Project',
      corporateTitle: 'Estrutura Corporativa',
      holding: 'Registro da Bkny Holding Global S.A.',
      bank: 'Akny Bank Global S.A.',
      jurisdiction: 'Jurisdição neutra: Uruguai',
    },
    contact: {
      title: 'Conecte-se com o Futuro',
      subtitle: 'Oportunidades bilionárias aguardam investidores visionários.',
      leadership: 'Liderança Executiva',
      ceo: 'CEO & Founder Partner Project',
      cofounder: 'Co-fundadora',
      phone: 'Telefone',
      email: 'Email',
      mainEmail: 'Email Principal',
      institutional: 'Contatos Institucionais',
      sendProposal: 'Envie Sua Proposta',
      fullName: 'Nome Completo',
      namePlaceholder: 'Seu nome',
      company: 'Empresa ou Organização',
      companyPlaceholder: 'Nome da empresa',
      corporateEmail: 'Email Corporativo',
      emailPlaceholder: 'seu@email.com',
      message: 'Mensagem',
      messagePlaceholder: 'Descreva sua proposta ou interesse...',
      sendBtn: 'Enviar Proposta',
      footer: '© 2026 SUPREMUSPORTS. Todos os direitos reservados.',
    },
  },
  en: {
    navbar: {
      home: 'Home',
      ecosystem: 'Ecosystem',
      infrastructure: 'Infrastructure',
      investment: 'Investment',
      impact: 'Impact',
      contact: 'Contact',
    },
    hero: {
      title: 'SUPREMUSPORTS AAA+',
      subtitle1: 'The Ecosystem That Redefines Luxury,',
      subtitle2: 'Entertainment and Business',
      description: 'For those who demand more than exclusivity, they demand greatness.',
      institutionalBtn: 'Institutional Presentation',
      investorsBtn: 'Talk to Investors',
    },
    executiveSummary: {
      title1: 'A Global Platform.',
      title2: 'A New Economic Paradigm.',
      stores: 'Integrated Stores',
      abl: 'GLA (Gross Leasable Area)',
      revenue: 'Estimated Annual Shopping Revenue',
    },
    concept: {
      title1: "It's not just a mall. It's not a developer.",
      title2: "It's a Global Business Platform.",
      paragraph1: 'SUPREMUSPORTS operates under the Werner Platform Thesis, an economic model that integrates multiple business verticals into a self-sustaining ecosystem.',
      paragraph2: 'Unlike traditional models, it generates exponential value through synergy between entertainment, infrastructure and commercial operations.',
      paragraph3: 'The result: a system that multiplies value through network effects, creating insurmountable barriers to entry.',
      exploreBtn: 'Explore the Ecosystem',
    },
    ecosystem: {
      title: 'Integrated Global Ecosystem',
      subtitle: 'A business architecture that combines elite sports entertainment with world-class commercial infrastructure.',
      items: {
        olympics: {
          title: 'Indoor Olympic Sports',
          description: 'International standard infrastructure for indoor Olympic sports with cutting-edge technology.',
        },
        snooker: {
          title: 'International Snooker',
          description: 'Professional championships 52 weeks a year with global broadcast and million-dollar prizes.',
        },
        leagues: {
          title: 'Proprietary Leagues',
          description: 'Exclusive sports leagues with disruptive monetization models and proprietary rights.',
        },
        media: {
          title: 'Global Media Rights',
          description: 'International content distribution with strategic partnerships in over 180 countries.',
        },
        tennis: {
          title: 'Multi-Category Tennis',
          description: 'Tournaments from U-17 to Masters with premium infrastructure and international calendar.',
        },
        monetization: {
          title: 'International Monetization',
          description: 'Multiple revenue streams: ticketing, media, sponsorship, licensing and merchandising.',
        },
      },
    },
    infrastructure: {
      title: 'Infrastructure Portfolio',
      subtitle: 'A constellation of integrated developments that establish a new global standard of excellence.',
      items: {
        hotel: 'Hotel Resort & Club',
        casino: 'Vkny Club Casino',
        waterpark: 'Mega Water Park',
        retail: 'Ultra Luxury Center',
        university: 'Fkny Global University',
        executive: 'Executive Center',
        airport: 'SKNY Airport',
        residential: 'A+ Condominium',
        agro: 'Dkny Agroplat',
        hospital: 'Regional Hospital',
        logistics: 'Logistics Center',
        airline: 'TKNY Airlines',
        bank: 'AKNY Bank Global',
        solar: 'Solar Farm',
        pool: 'Olympic Pool',
        shopping: 'Shopping Master Plan',
        golf: 'Golf Course',
        luxury: 'Ultra Luxury Commercial Center For Billionaires and Millionaires',
        tennis: 'Tennis Court',
      },
      metrics: {
        hotel: '6,862 Units',
        casino: 'Premium Gaming',
        waterpark: 'World Class',
        retail: 'AAA+ Retail',
        university: 'Higher Education',
        executive: 'Conventions',
        airport: 'Executive',
        residential: 'Residential',
        agro: 'Agribusiness',
        hospital: 'AAA Healthcare',
        logistics: 'Wholesale',
        airline: 'Tourism',
        bank: 'Banking',
        solar: '500MW ESG',
        pool: 'Olympic Standard',
        shopping: 'Ultra Luxury',
        golf: 'Championship',
        luxury: 'Retail Center',
        tennis: 'Premium Sports',
      },
    },
    impact: {
      title: 'Scale and Impact',
      subtitle: 'Numbers that redefine the concept of magnitude in global entertainment.',
      metrics: {
        users: {
          number: '324 Million',
          label: 'Users per Year',
          sublabel: 'Projected Annual Traffic',
        },
        events: {
          number: '90 Events',
          label: 'Simultaneous per Day',
          sublabel: 'Continuous Operation',
        },
        radius: {
          number: '500km Radius',
          label: 'Regional Impact',
          sublabel: 'Zone of Influence',
        },
        jobs: {
          number: '2.2 Million',
          label: 'Jobs',
          sublabel: 'Direct and Indirect',
        },
        circulation: {
          number: 'US$ 10B',
          label: 'Salary Circulation',
          sublabel: 'Annual Economic Impact',
        },
        tax: {
          number: 'US$ 5.8B',
          label: 'Tax Collection',
          sublabel: 'Tax Contribution',
        },
      },
      quote: '"An ecosystem that not only participates in the global economy, ',
      quoteHighlight: 'it redefines it',
    },
    investment: {
      title: 'A Structured Billion-Dollar Opportunity',
      subtitle: 'Exponential returns supported by solid economic fundamentals and a proven scalable business model.',
      totalInvestment: 'Total Investment',
      revenueYear1: 'Year 1 Revenue',
      netProfit: 'Projected Net Profit',
      netProfitDesc: '70% net margin on gross revenue',
      opex: 'Operating Expenses',
      opexDesc: 'Operational efficiency through automation and scale',
      returnTitle: 'Differentiated Return Structure',
      returnDesc: 'Multiple recurring revenue streams ensure predictability and sustainable growth. A business model that combines resilience with exponential growth.',
      memoBtn: 'Receive Confidential Memorandum',
    },
    validation: {
      title: 'Strategic Validation',
      subtitle: 'Fundamentals that support excellence and ensure impeccable execution.',
      legal: {
        title: 'Solid Legal Structure',
        description: 'Operation under neutral jurisdiction with international standard corporate governance. Bulletproof legal structure and full compliance with global regulations.',
      },
      model: {
        title: 'Disruptive Proprietary Model',
        description: 'The Werner Platform Thesis establishes insurmountable barriers to entry through intellectual property and exponential network effects.',
      },
      global: {
        title: 'Proven Global Reach',
        description: 'Strategic partnerships in over 180 countries, international media infrastructure and unprecedented distribution capacity in the market.',
      },
      execution: {
        title: 'World-Class Execution',
        description: 'Executive team with proven track record in international mega-projects. Execution methodology based on AAA+ global standards.',
      },
      quote: '"We don\'t just build infrastructure. ',
      quoteHighlight: 'We build the future of global entertainment.',
      quoteAuthor: 'Amauri Tomaz, CEO & Founder Partner Project',
      corporateTitle: 'Corporate Structure',
      holding: 'Bkny Holding Global S.A. Registration',
      bank: 'Akny Bank Global S.A.',
      jurisdiction: 'Neutral jurisdiction: Uruguay',
    },
    contact: {
      title: 'Connect with the Future',
      subtitle: 'Billion-dollar opportunities await visionary investors.',
      leadership: 'Executive Leadership',
      ceo: 'CEO & Founder Partner Project',
      cofounder: 'Co-founder',
      phone: 'Phone',
      email: 'Email',
      mainEmail: 'Main Email',
      institutional: 'Institutional Contacts',
      sendProposal: 'Send Your Proposal',
      fullName: 'Full Name',
      namePlaceholder: 'Your name',
      company: 'Company or Organization',
      companyPlaceholder: 'Company name',
      corporateEmail: 'Corporate Email',
      emailPlaceholder: 'your@email.com',
      message: 'Message',
      messagePlaceholder: 'Describe your proposal or interest...',
      sendBtn: 'Send Proposal',
      footer: '© 2026 SUPREMUSPORTS. All rights reserved.',
    },
  },
};
