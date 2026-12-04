export const locales = ["en", "es", "pt", "ja"] as const;
export const localizedLocales = ["es", "pt", "ja"] as const;

export type Locale = (typeof locales)[number];
export type LocalizedLocale = (typeof localizedLocales)[number];

type ContentCard = { title: string; text: string };

export type Translation = {
  languageLabel: string;
  a11y: { navigation: string; home: string; backToTop: string; skipToContent: string };
  seo: { title: string; description: string; keywords: string[] };
  nav: { creators: string; clients: string; research: string; value: string; status: string };
  hero: {
    eyebrow: string;
    beforeHighlight: string;
    highlight: string;
    afterHighlight: string;
    description: string;
    cta: string;
    whyLink: string;
  };
  workflow: { label: string; steps: string[] };
  markets: { label: string; categories: ContentCard[] };
  creators: { label: string; heading: string; benefits: string[] };
  clients: { label: string; heading: string; benefits: string[] };
  why: { label: string; problem: string; proposal: string };
  research: { label: string; heading: string; description: string; findings: ContentCard[] };
  empathy: {
    label: string;
    heading: string;
    description: string;
    personas: { name: string; summary: string; items: { label: string; text: string }[] }[];
  };
  value: {
    label: string;
    heading: string;
    description: string;
    pillars: { number: string; title: string; text: string }[];
    promiseLabel: string;
    promise: string;
  };
  business: { label: string; heading: string; description: string; terms: string[]; status: string };
  ai: {
    label: string;
    headingFirst: string;
    headingSecond: string;
    description: string;
    features: string[];
    planned: string;
  };
  closing: { eyebrow: string; heading: string; description: string; launch: string; status: string };
  footerStatus: string;
};

export const translations: Record<Locale, Translation> = {
  en: {
    languageLabel: "Choose language",
    a11y: {
      navigation: "Main navigation",
      home: "Furrify home",
      backToTop: "Back to top",
      skipToContent: "Skip to content",
    },
    seo: {
      title: "Furrify | Independent creators and creative commissions",
      description: "A marketplace in development for furry, cosplay and digital art commissions. Furrify aims to bring discovery, agreements, payments and progress into one place.",
      keywords: ["creative marketplace", "fursuits", "cosplay", "digital art", "creative commissions", "independent creators"],
    },
    nav: {
      creators: "Creators",
      clients: "Clients",
      research: "Insights",
      value: "Value",
      status: "In development",
    },
    hero: {
      eyebrow: "Early-stage startup · In active development",
      beforeHighlight: "The marketplace for ",
      highlight: "independent creators",
      afterHighlight: " and their clients.",
      description: "Discover artists, fursuit makers and cosplay creators. Organize commissions, agree on terms, and keep communication, payments and progress in one place.",
      cta: "Meet the community",
      whyLink: "Why Furrify",
    },
    workflow: {
      label: "Planned commission workflow",
      steps: ["Discover", "Define", "Get a quote", "Agree", "Pay", "Track progress", "Complete"],
    },
    markets: {
      label: "Creative commissions",
      categories: [
        { title: "Furry", text: "Fursuits, partial suits and custom accessories." },
        { title: "Cosplay", text: "Costumes, props and custom pieces." },
        { title: "Digital art", text: "Illustrations, character designs and reference sheets." },
      ],
    },
    creators: {
      label: "For creators",
      heading: "Helping your work get discovered and your commissions run smoothly.",
      benefits: ["Showcase your work", "Manage commission requests", "Keep project details organized", "Build trust with clients"],
    },
    clients: {
      label: "For clients",
      heading: "A clearer way to find the right creator and follow every stage of the work.",
      benefits: ["Discover creators", "Compare portfolios", "Structure commission requests", "Follow project progress"],
    },
    why: {
      label: "Why Furrify",
      problem: "Commission workflows today are fragmented across social media, messaging apps and payment platforms.",
      proposal: "Furrify is being built to bring discovery, portfolios, requests, communication, progress, payments and project history together.",
    },
    research: {
      label: "Insights from interviews",
      heading: "What we have learned through interviews.",
      description: "These qualitative findings guide the platform's development. They highlight challenges in discovering, agreeing on and managing creative commissions.",
      findings: [
        { title: "Scattered information and portfolios", text: "Work samples, availability and commission details are spread across social networks and conversations, making comparison difficult." },
        { title: "Unclear prices, materials and terms", text: "Scope, materials, revisions and additional costs need to be clarified before work begins." },
        { title: "Communication and progress gaps", text: "Scattered messages and limited progress updates make it difficult to follow decisions and delivery estimates." },
        { title: "Late payments and uncertainty", text: "Late payments disrupt creators' planning. Unclear payment stages also create uncertainty for clients." },
        { title: "The need to build trust", text: "Work samples, reputation and clear agreements help people decide whom to work with and what to expect." },
        { title: "Administrative workload", text: "Answering questions, organizing requests and coordinating payments and updates take time away from creative work." },
      ],
    },
    empathy: {
      label: "Understanding both sides",
      heading: "Two sides of the same commission.",
      description: "A shared view of creators' and clients' priorities, pressures and needs, informed by the interviews.",
      personas: [
        {
          name: "Creators",
          summary: "Protecting time, income and client trust while delivering quality work.",
          items: [
            { label: "Priorities & pressures", text: "Variable income, late payments and misunderstandings make planning difficult." },
            { label: "Working context", text: "Discovery through social media and referrals, with information and requests spread across channels." },
            { label: "Current practices", text: "Sharing portfolios, explaining terms and coordinating each commission manually." },
            { label: "Business needs", text: "A clear portfolio, production planning, payment stages and a lasting conversation history." },
          ],
        },
        {
          name: "Clients",
          summary: "Finding the right style and a fair price, with clarity from the first contact to completion.",
          items: [
            { label: "Priorities & concerns", text: "Silence, delays and unclear costs make it harder to feel confident about a commission." },
            { label: "Decision context", text: "Scattered portfolios, waitlists and recommendations make comparison a manual task." },
            { label: "Current practices", text: "Comparing style, price and reputation, sending references and asking about revisions." },
            { label: "What builds confidence", text: "Clear prices and terms, delivery estimates, relevant work samples and visible progress." },
          ],
        },
      ],
    },
    value: {
      label: "Value proposition",
      heading: "From scattered messages to a commission everyone can follow.",
      description: "We aim to centralize the full commission cycle. Furrify provides technology to support commissions; it does not make products or replace creators.",
      pillars: [
        { number: "01", title: "Discover with confidence", text: "We plan to bring portfolios, styles, availability and commission information together to make choosing a creator easier." },
        { number: "02", title: "Define, quote and agree", text: "The goal is to clarify scope, materials, revisions, estimates, terms and payment stages before work begins." },
        { number: "03", title: "Pay, track and complete", text: "We aim to keep messages, references, progress, payments and decisions attached to each commission through completion." },
      ],
      promiseLabel: "Our goal",
      promise: "More clarity for clients. More control for creators. Better commissions for both.",
    },
    business: {
      label: "Proposed business model",
      heading: "Clear terms. Creators in control.",
      description: "We are validating a transaction-based model to support the platform and the people who create.",
      terms: [
        "Free browsing and discovery for buyers.",
        "A proposed initial commission of 5% on transactions made through the platform.",
        "Creators retain control over their prices, terms and work.",
        "Payment processing through external payment providers.",
      ],
      status: "Model under validation. Transactions and fees are not yet enabled.",
    },
    ai: {
      label: "Planned AI-assisted workflows",
      headingFirst: "Less admin.",
      headingSecond: "More creating.",
      description: "We are exploring AI assistance to reduce administrative work: organizing requirements, summarizing conversations and helping with routine tasks. Its purpose is not to generate illustrations, replace artists or appropriate their work.",
      features: ["Structuring commission requirements", "Summarizing project conversations", "Guidance for creators joining the platform", "Customer support assistance", "Administrative workflow automation"],
      planned: "Planned",
    },
    closing: {
      eyebrow: "Our first creative community",
      heading: "Let's build the future of creative commissions.",
      description: "We are bringing together our first community of artists, makers and cosplay creators interested in helping shape Furrify from the start.",
      launch: "Furrify is in active development. We are planning promotional activities in digital communities and at events during 2027.",
      status: "We will share how to participate soon.",
    },
    footerStatus: "In active development",
  },
  es: {
    languageLabel: "Elegir idioma",
    a11y: {
      navigation: "Navegación principal",
      home: "Inicio de Furrify",
      backToTop: "Volver al inicio",
      skipToContent: "Saltar al contenido",
    },
    seo: {
      title: "Furrify | Creadores independientes y encargos creativos",
      description: "Marketplace en desarrollo para encargos furry, cosplay y arte digital. Furrify busca reunir descubrimiento, acuerdos, pagos y seguimiento en un solo lugar.",
      keywords: ["marketplace creativo", "fursuits", "cosplay", "arte digital", "encargos creativos", "creadores independientes"],
    },
    nav: {
      creators: "Creadores",
      clients: "Clientes",
      research: "Hallazgos",
      value: "Propuesta",
      status: "En desarrollo",
    },
    hero: {
      eyebrow: "Startup en etapa inicial · En desarrollo activo",
      beforeHighlight: "El marketplace para ",
      highlight: "creadores independientes",
      afterHighlight: " y sus clientes.",
      description: "Descubre artistas, fabricantes de fursuits y creadores de cosplay. Organiza encargos, acuerda condiciones y mantén la comunicación, los pagos y el progreso en un solo lugar.",
      cta: "Conoce la comunidad",
      whyLink: "Por qué Furrify",
    },
    workflow: {
      label: "Ciclo de contratación previsto",
      steps: ["Descubrir", "Definir", "Cotizar", "Acordar", "Pagar", "Dar seguimiento", "Completar"],
    },
    markets: {
      label: "Creación por encargo",
      categories: [
        { title: "Furry", text: "Fursuits, parciales y accesorios personalizados." },
        { title: "Cosplay", text: "Vestuario, utilería y piezas personalizadas." },
        { title: "Arte digital", text: "Ilustraciones, diseños de personajes y referencias." },
      ],
    },
    creators: {
      label: "Para creadores",
      heading: "Buscamos que tu trabajo sea más fácil de descubrir y tus encargos, más fáciles de gestionar.",
      benefits: ["Muestra tu trabajo", "Gestiona solicitudes de encargo", "Mantén organizados los detalles", "Genera confianza con tus clientes"],
    },
    clients: {
      label: "Para clientes",
      heading: "Una forma más clara de encontrar al creador ideal y seguir cada etapa del trabajo.",
      benefits: ["Descubre creadores", "Compara portafolios", "Estructura solicitudes de encargo", "Sigue el progreso del proyecto"],
    },
    why: {
      label: "Por qué Furrify",
      problem: "Hoy, el proceso de un encargo está fragmentado entre redes sociales, aplicaciones de mensajería y plataformas de pago.",
      proposal: "Furrify se está creando para reunir descubrimiento, portafolios, solicitudes, comunicación, seguimiento, pagos e historial.",
    },
    research: {
      label: "Hallazgos de las entrevistas",
      heading: "Lo que hemos descubierto a través de las entrevistas.",
      description: "Estos hallazgos cualitativos orientan el desarrollo de la plataforma. Reflejan dificultades al descubrir, acordar y gestionar encargos creativos.",
      findings: [
        { title: "Información y portafolios dispersos", text: "Los trabajos, la disponibilidad y los detalles de contratación se reparten entre redes sociales y conversaciones, lo que dificulta comparar opciones." },
        { title: "Dificultad para definir precios, materiales y condiciones", text: "El alcance, los materiales, las revisiones y los costos adicionales necesitan aclararse antes de iniciar el trabajo." },
        { title: "Problemas de comunicación y seguimiento", text: "Los mensajes dispersos y la falta de avances visibles dificultan seguir las decisiones y los tiempos estimados de entrega." },
        { title: "Pagos tardíos e incertidumbre", text: "Los retrasos en los pagos afectan la planeación de los creadores. La falta de claridad en las etapas de pago también genera incertidumbre para los clientes." },
        { title: "Necesidad de generar confianza", text: "Las muestras de trabajo, la reputación y los acuerdos claros ayudan a decidir con quién trabajar y qué esperar del encargo." },
        { title: "Carga administrativa para los creadores", text: "Responder consultas, organizar solicitudes y coordinar pagos y avances resta tiempo al trabajo creativo." },
      ],
    },
    empathy: {
      label: "Comprender a ambas partes",
      heading: "Dos lados de un mismo encargo.",
      description: "Una visión compartida de las prioridades, presiones y necesidades de creadores y clientes, basada en las entrevistas.",
      personas: [
        {
          name: "Creadores",
          summary: "Proteger su tiempo, sus ingresos y la confianza del cliente mientras entregan trabajo de calidad.",
          items: [
            { label: "Prioridades y presiones", text: "Los ingresos variables, los pagos tardíos y los malentendidos dificultan la planeación." },
            { label: "Contexto de trabajo", text: "El descubrimiento ocurre en redes y recomendaciones, con información y solicitudes repartidas entre canales." },
            { label: "Gestión actual", text: "Comparten portafolios, explican condiciones y coordinan cada encargo de forma manual." },
            { label: "Necesidades del negocio", text: "Portafolio claro, planeación de producción, etapas de pago e historial de conversación." },
          ],
        },
        {
          name: "Clientes",
          summary: "Encontrar el estilo adecuado y un precio justo, con claridad desde el primer contacto hasta la entrega.",
          items: [
            { label: "Prioridades e inquietudes", text: "El silencio, los retrasos y los costos poco claros dificultan confiar en el proceso." },
            { label: "Contexto de decisión", text: "Los portafolios dispersos, las listas de espera y las recomendaciones obligan a comparar manualmente." },
            { label: "Gestión actual", text: "Comparan estilo, precio y reputación, envían referencias y preguntan por revisiones." },
            { label: "Factores de confianza", text: "Precios y condiciones claras, tiempos estimados, muestras relevantes y avances visibles." },
          ],
        },
      ],
    },
    value: {
      label: "Propuesta de valor",
      heading: "De mensajes dispersos a un encargo que todos pueden seguir.",
      description: "Buscamos centralizar el ciclo completo de contratación. Furrify proporciona infraestructura tecnológica para facilitar los encargos; no fabrica productos ni sustituye a los creadores.",
      pillars: [
        { number: "01", title: "Descubrir con confianza", text: "Planeamos reunir portafolios, estilos, disponibilidad e información de contratación para facilitar la elección de un creador." },
        { number: "02", title: "Definir, cotizar y acordar", text: "El objetivo es aclarar el alcance, los materiales, las revisiones, los tiempos, las condiciones y las etapas de pago antes de iniciar." },
        { number: "03", title: "Pagar, seguir y completar", text: "Buscamos mantener mensajes, referencias, avances, pagos y decisiones vinculados a cada encargo hasta su entrega." },
      ],
      promiseLabel: "Nuestro objetivo",
      promise: "Más claridad para los clientes. Más control para los creadores. Mejores encargos para ambos.",
    },
    business: {
      label: "Modelo comercial previsto",
      heading: "Condiciones claras. Creadores con el control.",
      description: "Estamos validando un modelo basado en transacciones para sostener la plataforma y apoyar a quienes crean.",
      terms: [
        "Consulta y descubrimiento gratuitos para compradores.",
        "Comisión inicial propuesta del 5% por transacciones realizadas a través de la plataforma.",
        "Los creadores mantienen el control de sus precios, condiciones y trabajo.",
        "Procesamiento mediante proveedores externos de pago.",
      ],
      status: "Modelo en validación. Las transacciones y el cobro de comisiones todavía no están habilitados.",
    },
    ai: {
      label: "Flujos previstos con asistencia de IA",
      headingFirst: "Menos gestión.",
      headingSecond: "Más creación.",
      description: "Exploramos asistencia de IA para reducir el trabajo administrativo: organizar requisitos, resumir conversaciones y apoyar tareas rutinarias. Su propósito no es generar ilustraciones, sustituir artistas ni apropiarse de su trabajo.",
      features: ["Estructuración de requisitos", "Resumen de conversaciones", "Orientación para incorporar creadores", "Asistencia en atención al cliente", "Automatización de tareas administrativas"],
      planned: "Previsto",
    },
    closing: {
      eyebrow: "Nuestra primera comunidad creativa",
      heading: "Construyamos el futuro de los encargos creativos.",
      description: "Estamos formando nuestra primera comunidad de artistas, makers y creadores de cosplay interesados en participar en las primeras etapas de Furrify.",
      launch: "Furrify está en desarrollo activo y contempla actividades de promoción en comunidades digitales y eventos durante 2027.",
      status: "Próximamente compartiremos cómo participar.",
    },
    footerStatus: "En desarrollo activo",
  },
  pt: {
    languageLabel: "Escolher idioma",
    a11y: {
      navigation: "Navegação principal",
      home: "Início da Furrify",
      backToTop: "Voltar ao início",
      skipToContent: "Pular para o conteúdo",
    },
    seo: {
      title: "Furrify | Criadores independentes e encomendas criativas",
      description: "Marketplace em desenvolvimento para encomendas furry, cosplay e arte digital. A Furrify busca reunir descoberta, acordos, pagamentos e acompanhamento em um só lugar.",
      keywords: ["marketplace criativo", "fursuits", "cosplay", "arte digital", "encomendas criativas", "criadores independentes"],
    },
    nav: {
      creators: "Criadores",
      clients: "Clientes",
      research: "Descobertas",
      value: "Proposta",
      status: "Em desenvolvimento",
    },
    hero: {
      eyebrow: "Startup em estágio inicial · Em desenvolvimento ativo",
      beforeHighlight: "O marketplace para ",
      highlight: "criadores independentes",
      afterHighlight: " e seus clientes.",
      description: "Descubra artistas, fabricantes de fursuits e criadores de cosplay. Organize encomendas, combine as condições e mantenha a comunicação, os pagamentos e o progresso em um só lugar.",
      cta: "Conheça a comunidade",
      whyLink: "Por que Furrify",
    },
    workflow: {
      label: "Ciclo de contratação previsto",
      steps: ["Descobrir", "Definir", "Orçar", "Combinar", "Pagar", "Acompanhar", "Concluir"],
    },
    markets: {
      label: "Criação sob encomenda",
      categories: [
        { title: "Furry", text: "Fursuits, trajes parciais e acessórios personalizados." },
        { title: "Cosplay", text: "Figurinos, adereços e peças personalizadas." },
        { title: "Arte digital", text: "Ilustrações, designs de personagens e fichas de referência." },
      ],
    },
    creators: {
      label: "Para criadores",
      heading: "Queremos facilitar a descoberta do seu trabalho e a gestão das suas encomendas.",
      benefits: ["Mostre seu trabalho", "Gerencie pedidos de encomenda", "Mantenha os detalhes organizados", "Construa confiança com seus clientes"],
    },
    clients: {
      label: "Para clientes",
      heading: "Um caminho mais claro para encontrar o criador ideal e acompanhar cada etapa do trabalho.",
      benefits: ["Descubra criadores", "Compare portfólios", "Estruture pedidos de encomenda", "Acompanhe o progresso do projeto"],
    },
    why: {
      label: "Por que Furrify",
      problem: "Hoje, o processo de uma encomenda está fragmentado entre redes sociais, aplicativos de mensagens e plataformas de pagamento.",
      proposal: "A Furrify está sendo criada para reunir descoberta, portfólios, pedidos, comunicação, acompanhamento, pagamentos e histórico.",
    },
    research: {
      label: "Descobertas das entrevistas",
      heading: "O que descobrimos por meio das entrevistas.",
      description: "Estas descobertas qualitativas orientam o desenvolvimento da plataforma. Elas revelam dificuldades para descobrir, combinar e gerenciar encomendas criativas.",
      findings: [
        { title: "Informações e portfólios dispersos", text: "Trabalhos, disponibilidade e detalhes de contratação ficam espalhados entre redes sociais e conversas, dificultando a comparação de opções." },
        { title: "Dificuldade para definir preços, materiais e condições", text: "Escopo, materiais, revisões e custos adicionais precisam ser esclarecidos antes do início do trabalho." },
        { title: "Problemas de comunicação e acompanhamento", text: "Mensagens dispersas e a falta de atualizações visíveis dificultam acompanhar decisões e estimativas de entrega." },
        { title: "Pagamentos atrasados e incerteza", text: "Atrasos nos pagamentos afetam o planejamento dos criadores. Etapas de pagamento pouco claras também geram incerteza para os clientes." },
        { title: "Necessidade de construir confiança", text: "Exemplos de trabalhos, reputação e acordos claros ajudam a decidir com quem trabalhar e o que esperar da encomenda." },
        { title: "Carga administrativa para os criadores", text: "Responder dúvidas, organizar pedidos e coordenar pagamentos e atualizações reduz o tempo disponível para criar." },
      ],
    },
    empathy: {
      label: "Entender os dois lados",
      heading: "Dois lados da mesma encomenda.",
      description: "Uma visão compartilhada das prioridades, pressões e necessidades de criadores e clientes, com base nas entrevistas.",
      personas: [
        {
          name: "Criadores",
          summary: "Proteger seu tempo, sua renda e a confiança do cliente enquanto entregam um trabalho de qualidade.",
          items: [
            { label: "Prioridades e pressões", text: "Renda variável, pagamentos atrasados e mal-entendidos dificultam o planejamento." },
            { label: "Contexto de trabalho", text: "A descoberta acontece em redes sociais e indicações, com informações e pedidos espalhados por vários canais." },
            { label: "Gestão atual", text: "Compartilham portfólios, explicam condições e coordenam cada encomenda manualmente." },
            { label: "Necessidades do negócio", text: "Portfólio claro, planejamento de produção, etapas de pagamento e histórico de conversas." },
          ],
        },
        {
          name: "Clientes",
          summary: "Encontrar o estilo certo e um preço justo, com clareza do primeiro contato até a entrega.",
          items: [
            { label: "Prioridades e preocupações", text: "Silêncio, atrasos e custos pouco claros dificultam a confiança no processo." },
            { label: "Contexto de decisão", text: "Portfólios dispersos, listas de espera e indicações tornam a comparação uma tarefa manual." },
            { label: "Gestão atual", text: "Comparam estilo, preço e reputação, enviam referências e perguntam sobre revisões." },
            { label: "Fatores de confiança", text: "Preços e condições claros, prazos estimados, exemplos relevantes e progresso visível." },
          ],
        },
      ],
    },
    value: {
      label: "Proposta de valor",
      heading: "De mensagens dispersas a uma encomenda que todos podem acompanhar.",
      description: "Queremos centralizar todo o ciclo de contratação. A Furrify oferece infraestrutura tecnológica para facilitar encomendas; não fabrica produtos nem substitui os criadores.",
      pillars: [
        { number: "01", title: "Descobrir com confiança", text: "Planejamos reunir portfólios, estilos, disponibilidade e informações de contratação para facilitar a escolha de um criador." },
        { number: "02", title: "Definir, orçar e combinar", text: "O objetivo é esclarecer escopo, materiais, revisões, prazos, condições e etapas de pagamento antes de começar." },
        { number: "03", title: "Pagar, acompanhar e concluir", text: "Queremos manter mensagens, referências, atualizações, pagamentos e decisões vinculados a cada encomenda até a entrega." },
      ],
      promiseLabel: "Nosso objetivo",
      promise: "Mais clareza para clientes. Mais controle para criadores. Encomendas melhores para ambos.",
    },
    business: {
      label: "Modelo comercial previsto",
      heading: "Condições claras. Criadores no controle.",
      description: "Estamos validando um modelo baseado em transações para sustentar a plataforma e apoiar quem cria.",
      terms: [
        "Consulta e descoberta gratuitas para compradores.",
        "Comissão inicial proposta de 5% sobre transações realizadas pela plataforma.",
        "Os criadores mantêm o controle dos seus preços, condições e trabalho.",
        "Processamento por provedores externos de pagamento.",
      ],
      status: "Modelo em validação. As transações e a cobrança de comissões ainda não estão habilitadas.",
    },
    ai: {
      label: "Fluxos previstos com assistência de IA",
      headingFirst: "Menos gestão.",
      headingSecond: "Mais criação.",
      description: "Exploramos a assistência de IA para reduzir o trabalho administrativo: organizar requisitos, resumir conversas e apoiar tarefas rotineiras. Seu propósito não é gerar ilustrações, substituir artistas nem se apropriar do trabalho deles.",
      features: ["Estruturação de requisitos", "Resumo de conversas", "Orientação para a entrada de criadores", "Assistência no atendimento ao cliente", "Automação de tarefas administrativas"],
      planned: "Previsto",
    },
    closing: {
      eyebrow: "Nossa primeira comunidade criativa",
      heading: "Vamos construir o futuro das encomendas criativas.",
      description: "Estamos formando nossa primeira comunidade de artistas, makers e criadores de cosplay interessados em participar das primeiras etapas da Furrify.",
      launch: "A Furrify está em desenvolvimento ativo e planeja atividades de divulgação em comunidades digitais e eventos durante 2027.",
      status: "Em breve, compartilharemos como participar.",
    },
    footerStatus: "Em desenvolvimento ativo",
  },
  ja: {
    languageLabel: "言語を選択",
    a11y: {
      navigation: "メインナビゲーション",
      home: "Furrifyのホーム",
      backToTop: "ページの先頭へ",
      skipToContent: "本文へ移動",
    },
    seo: {
      title: "Furrify | 個人クリエイターとオーダーメイド制作",
      description: "ファーリー、コスプレ、デジタルアートの制作依頼を支える、開発中のマーケットプレイス。クリエイター探しから合意、支払い、進捗確認までを一か所にまとめることを目指しています。",
      keywords: ["クリエイターマーケットプレイス", "ファースーツ", "コスプレ", "デジタルアート", "制作依頼", "個人クリエイター"],
    },
    nav: {
      creators: "クリエイターへ",
      clients: "依頼者へ",
      research: "インタビューの知見",
      value: "提供価値",
      status: "開発中",
    },
    hero: {
      eyebrow: "立ち上げ段階のスタートアップ · 開発進行中",
      beforeHighlight: "",
      highlight: "個人クリエイター",
      afterHighlight: "と依頼者をつなぐマーケットプレイス。",
      description: "アーティスト、ファースーツ製作者、コスプレ衣装・小道具のクリエイターを見つける。依頼内容や条件を整理し、連絡、支払い、進捗を一か所で管理することを目指しています。",
      cta: "コミュニティについて",
      whyLink: "Furrifyが目指すもの",
    },
    workflow: {
      label: "構想中の依頼フロー",
      steps: ["見つける", "内容を決める", "見積もる", "合意する", "支払う", "進捗を確認する", "完了する"],
    },
    markets: {
      label: "オーダーメイドのクリエイティブ制作",
      categories: [
        { title: "ファーリー", text: "ファースーツ、部分着ぐるみ、オーダーメイドのアクセサリー。" },
        { title: "コスプレ", text: "衣装、小道具、オーダーメイドのパーツ。" },
        { title: "デジタルアート", text: "イラスト、キャラクターデザイン、設定資料。" },
      ],
    },
    creators: {
      label: "クリエイターへ",
      heading: "作品を見つけてもらいやすく、依頼を管理しやすい環境を目指して。",
      benefits: ["作品を紹介する", "制作依頼を管理する", "案件の詳細を整理する", "依頼者との信頼を築く"],
    },
    clients: {
      label: "依頼者へ",
      heading: "自分に合うクリエイターを見つけ、制作の各段階を安心して見守るために。",
      benefits: ["クリエイターを探す", "ポートフォリオを比較する", "依頼内容を整理する", "制作の進捗を確認する"],
    },
    why: {
      label: "Furrifyが目指すもの",
      problem: "現在、制作依頼のやり取りはSNS、メッセージアプリ、決済サービスに分散しています。",
      proposal: "Furrifyは、クリエイター探し、作品紹介、依頼、連絡、進捗確認、支払い、案件履歴を一か所にまとめるために開発を進めています。",
    },
    research: {
      label: "インタビューから得た知見",
      heading: "インタビューを通じて見えてきたこと。",
      description: "インタビューから得た定性的な知見を、開発の指針としています。制作の依頼先を探し、条件を合意し、案件を進めるうえでの課題を整理しました。",
      findings: [
        { title: "情報と作品紹介の分散", text: "作品、受付状況、依頼条件がSNSや会話に散らばっており、比較しにくい状況があります。" },
        { title: "価格・素材・条件を決める難しさ", text: "制作範囲、素材、修正回数、追加料金を、着手前に明確にする必要があります。" },
        { title: "連絡と進捗確認の課題", text: "メッセージの分散や進捗共有の不足により、決定事項や納期の目安を把握しにくくなっています。" },
        { title: "支払いの遅れと不確実さ", text: "支払いの遅れはクリエイターの計画に影響します。支払いの段階が不明確だと、依頼者にも不安が生じます。" },
        { title: "信頼を築く必要性", text: "制作実績、評判、明確な合意内容は、依頼先を選び、完成までの見通しを立てるための判断材料になります。" },
        { title: "クリエイターの事務負担", text: "問い合わせへの回答、依頼の整理、支払いや進捗共有の調整に、創作のための時間が使われています。" },
      ],
    },
    empathy: {
      label: "双方の立場を理解する",
      heading: "一つの依頼、二つの立場。",
      description: "インタビューをもとに、クリエイターと依頼者それぞれの優先事項、負担、必要な支援を整理しました。",
      personas: [
        {
          name: "クリエイター",
          summary: "質の高い作品を届けながら、時間、収入、依頼者からの信頼を守りたい。",
          items: [
            { label: "優先事項と負担", text: "不安定な収入、支払いの遅れ、認識のずれが、計画を難しくしています。" },
            { label: "仕事を取り巻く環境", text: "SNSや紹介を通じて依頼につながる一方で、情報や依頼が複数の場所に分散しています。" },
            { label: "現在の進め方", text: "作品を紹介し、条件を説明し、案件ごとの調整を手作業で行っています。" },
            { label: "事業に必要な支援", text: "わかりやすい作品紹介、制作計画、段階ごとの支払い、会話履歴の保存。" },
          ],
        },
        {
          name: "依頼者",
          summary: "好みの作風と納得できる価格を選び、最初の相談から完成まで見通しを持ちたい。",
          items: [
            { label: "優先事項と不安", text: "連絡の途絶、遅延、不明瞭な費用は、依頼を安心して進める妨げになります。" },
            { label: "選ぶときの状況", text: "点在する作品紹介、受付待ちの情報、口コミを、自分で集めて比較しています。" },
            { label: "現在の進め方", text: "作風、価格、評判を比較し、参考資料を送り、修正の条件を確認しています。" },
            { label: "安心につながる情報", text: "明確な価格と条件、納期の目安、依頼に近い制作実績、目に見える進捗。" },
          ],
        },
      ],
    },
    value: {
      label: "提供価値",
      heading: "散らばったメッセージを、誰もが追える制作プロセスへ。",
      description: "依頼から完了までの流れを一か所にまとめることを目指しています。Furrifyは制作依頼を支える技術基盤であり、商品の製造やクリエイターの代わりとなる制作は行いません。",
      pillars: [
        { number: "01", title: "安心して見つける", text: "作品、作風、受付状況、依頼条件をまとめ、クリエイターを選びやすくする仕組みを計画しています。" },
        { number: "02", title: "内容・見積もり・合意", text: "着手前に、制作範囲、素材、修正、納期、条件、支払いの段階を明確にすることを目指しています。" },
        { number: "03", title: "支払い・進捗・完了", text: "完成まで、会話、参考資料、進捗、支払い、決定事項を各案件に紐づけて管理できる環境を目指しています。" },
      ],
      promiseLabel: "私たちの目標",
      promise: "依頼者には、より明確な見通しを。クリエイターには、より大きな裁量を。双方に、より良い制作依頼の体験を。",
    },
    business: {
      label: "検証中のビジネスモデル",
      heading: "条件を明確に。主導権はクリエイターに。",
      description: "プラットフォームの運営と創作活動を支えるため、取引に応じた手数料モデルを検証しています。",
      terms: [
        "依頼者による閲覧やクリエイター探しは無料。",
        "プラットフォーム上の取引に対する初期手数料として5%を提案。",
        "価格、条件、制作の主導権はクリエイターが維持。",
        "決済処理には外部の決済サービスを利用する予定。",
      ],
      status: "ビジネスモデルは検証中です。取引機能と手数料の徴収は、まだ開始していません。",
    },
    ai: {
      label: "計画中のAI事務支援",
      headingFirst: "管理を減らし、",
      headingSecond: "創作をもっと。",
      description: "要件の整理、会話の要約、日常的な事務作業の補助など、管理負担を減らすためのAI活用を検討しています。イラストの生成、アーティストの代替、作品の無断利用を目的とするものではありません。",
      features: ["依頼要件の整理", "案件ごとの会話の要約", "参加するクリエイターへの案内", "カスタマーサポートの補助", "事務作業の自動化"],
      planned: "計画中",
    },
    closing: {
      eyebrow: "最初のクリエイターコミュニティへ",
      heading: "制作依頼の未来を、一緒につくろう。",
      description: "Furrifyの初期段階から関わりたいアーティスト、メイカー、コスプレクリエイターとともに、最初のコミュニティづくりを進めています。",
      launch: "Furrifyは現在開発を進めており、2027年にはオンラインコミュニティやイベントでのプロモーション活動を計画しています。",
      status: "参加方法は、準備が整い次第お知らせします。",
    },
    footerStatus: "開発進行中",
  },
};

export function isLocalizedLocale(value: string): value is LocalizedLocale {
  return localizedLocales.includes(value as LocalizedLocale);
}
