export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ChaosNodeConfig {
  id: string;
  label: string;
  /** Scattered position (% relative to container center) */
  chaosX: number;
  chaosY: number;
  chaosRotate: number;
  /** Organized system position (% relative to container center) */
  flowX: number;
  flowY: number;
}

export interface SolutionCardItem {
  id: 'presenca' | 'automacao' | 'integracao' | 'controle';
  title: string;
  phrase: string;
  span: 'lg' | 'md';
}

export interface PracticalFlowItem {
  id: string;
  from: string;
  to: string;
  channel: string;
}

export interface MethodStepItem {
  number: string;
  title: string;
  caption: string;
}

export interface PlanItem {
  id: string;
  name: string;
  priceLabel: string;
  subtitle: string;
  highlighted?: boolean;
  keywords: [string, string, string];
  ctaLabel: string;
  whatsappMessage: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'ARVO',
    city: 'São Luís',
    state: 'MA',
    instagramHandle: '@arvodesenvolvimentos',
    instagramUrl: 'https://instagram.com/arvodesenvolvimentos',
    whatsappNumber: '5598988540550',
    whatsappDisplay: '(98) 98854-0550',
    defaultWhatsappMessage:
      'Olá, vim pelo site da ARVO e quero transformar um processo manual em solução inteligente.',
    logoAssetPath: '/assets/aistudio/logo_09653c6a.jpeg',
  },

  navLinks: [
    { label: 'A virada', href: '#virada' },
    { label: 'Soluções', href: '#solucoes' },
    { label: 'Na prática', href: '#na-pratica' },
    { label: 'Método', href: '#metodo' },
    { label: 'Planos', href: '#planos' },
  ] as NavLinkItem[],

  hero: {
    eyebrow: 'Sistemas inteligentes',
    title: 'Ideias que funcionam sozinhas.',
    subtitle: 'Sites e automações que transformam trabalho manual em tecnologia.',
    primaryCta: 'Falar no WhatsApp',
    secondaryCta: 'Ver a virada',
  },

  problem: {
    eyebrow: 'O cenário atual',
    words: ['Repetição.', 'Atraso.', 'Desorganização.', 'Tempo perdido.'],
    pivot: 'Existe um jeito melhor.',
    subPivot: 'Todo problema repetitivo pode virar uma solução inteligente.',
  },

  turnaround: {
    eyebrow: 'A virada',
    title: 'Do caos ao fluxo.',
    subtitle: 'Peças soltas se conectam em um único sistema contínuo.',
    nodes: [
      { id: 'n1', label: 'Entrada', chaosX: -27, chaosY: -26, chaosRotate: -14, flowX: -32, flowY: -22 },
      { id: 'n2', label: 'Mensagem', chaosX: 25, chaosY: -28, chaosRotate: 12, flowX: 0, flowY: -22 },
      { id: 'n3', label: 'Pedido', chaosX: -24, chaosY: 22, chaosRotate: 15, flowX: 32, flowY: -22 },
      { id: 'n4', label: 'Pagamento', chaosX: 26, chaosY: 20, chaosRotate: -12, flowX: -32, flowY: 22 },
      { id: 'n5', label: 'Registro', chaosX: -4, chaosY: 28, chaosRotate: 9, flowX: 0, flowY: 22 },
      { id: 'n6', label: 'Relatório', chaosX: 8, chaosY: -4, chaosRotate: -16, flowX: 32, flowY: 22 },
    ] as ChaosNodeConfig[],
  },

  solutions: {
    eyebrow: 'Soluções',
    title: 'O que construímos para você.',
    subtitle: 'Quatro frentes que se conectam para tirar o peso do trabalho manual.',
    items: [
      {
        id: 'presenca',
        title: 'Presença',
        phrase: 'Seu site profissional no ar, leve no celular e feito para gerar contato.',
        span: 'lg',
      },
      {
        id: 'automacao',
        title: 'Automação',
        phrase: 'Rotinas repetitivas rodando sozinhas, sem você precisar fazer tudo na mão.',
        span: 'md',
      },
      {
        id: 'integracao',
        title: 'Integração',
        phrase: 'Site, WhatsApp, pagamentos e dados conectados sem retrabalho.',
        span: 'md',
      },
      {
        id: 'controle',
        title: 'Controle',
        phrase: 'Atendimentos, pedidos e relatórios reunidos em um painel simples.',
        span: 'lg',
      },
    ] as SolutionCardItem[],
  },

  practical: {
    eyebrow: 'Na prática · Ilustrativo',
    title: 'Da ação ao resultado, sem atrito.',
    flows: [
      {
        id: 'msg-auto',
        from: 'Mensagem',
        to: 'Resposta automática',
        channel: 'Atendimento',
      },
      {
        id: 'order-pay',
        from: 'Pedido',
        to: 'Pagamento confirmado',
        channel: 'Operação',
      },
      {
        id: 'data-report',
        from: 'Dados',
        to: 'Relatório pronto',
        channel: 'Gestão',
      },
    ] as PracticalFlowItem[],
  },

  method: {
    eyebrow: 'Método',
    steps: [
      { number: '01', title: 'Entender.', caption: 'Mapeamos o que trava hoje.' },
      { number: '02', title: 'Desenhar.', caption: 'Arquitetura simples e direta.' },
      { number: '03', title: 'Construir.', caption: 'Código rápido e confiável.' },
      { number: '04', title: 'Evoluir.', caption: 'Ajustes conforme você cresce.' },
    ] as MethodStepItem[],
  },

  plans: {
    eyebrow: 'Planos',
    title: 'Simples de começar.',
    items: [
      {
        id: 'essencial',
        name: 'Essencial',
        priceLabel: 'R$ 300',
        subtitle: 'Landing page simples que leva o cliente direto para o seu WhatsApp.',
        keywords: ['Landing page enxuta', 'Direto pro WhatsApp', 'Rápida no celular'],
        ctaLabel: 'Quero o Essencial',
        whatsappMessage:
          'Olá, vim pelo site da ARVO e quero contratar o plano Essencial (R$ 300) — landing page simples com envio direto para o WhatsApp.',
      },
      {
        id: 'fluxo',
        name: 'Fluxo',
        priceLabel: 'R$ 500',
        subtitle: 'Site mais robusto com integração de API e automação ativa no fluxo.',
        highlighted: true,
        keywords: ['Site mais robusto', 'Integração com API', 'Automação ativa'],
        ctaLabel: 'Escolher Fluxo',
        whatsappMessage:
          'Olá, vim pelo site da ARVO e quero contratar o plano Fluxo (R$ 500) — site robusto com integração de API e automação.',
      },
      {
        id: 'sob-medida',
        name: 'Sob medida',
        priceLabel: 'Sob consulta',
        subtitle: 'Para empresas ou recursos específicos. Reunião de alinhamento pelo WhatsApp.',
        keywords: ['Projeto específico', 'Sistema sob demanda', 'Reunião de alinhamento'],
        ctaLabel: 'Agendar alinhamento',
        whatsappMessage:
          'Olá, vim pelo site da ARVO e quero marcar uma reunião de alinhamento para um projeto Sob medida.',
      },
    ] as PlanItem[],
  },

  closing: {
    eyebrow: 'Próximo passo',
    title: 'Qual problema vamos resolver?',
    cta: 'Falar no WhatsApp',
    whatsappMessage:
      'Olá, vim pelo site da ARVO. Tenho um processo repetitivo que quero transformar em solução inteligente.',
  },
} as const;
