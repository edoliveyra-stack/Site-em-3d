export const VEHICLE_ASSETS = {
  heroCarmine: '/src/assets/images/hero_911_gts_carmine_1795718470845.jpg',
  angleFrontCarmine: '/src/assets/images/angle_front_carmine_1795718471427.jpg',
  angleSideCarmine: '/src/assets/images/angle_side_carmine_1795718471117.jpg',
  angleRearCarmine: '/src/assets/images/angle_rear_carmine_1795718471488.jpg',
  angleFront34Slate: '/src/assets/images/angle_front_34_slate_1795718474210.jpg',
  interiorCockpit: '/src/assets/images/interior_cockpit_gts_1795718473258.jpg',
  detailHeadlight: '/src/assets/images/detail_headlight_matrix_1795718474175.jpg',
  detailWheel: '/src/assets/images/detail_wheel_centerlock_1795718475912.jpg',
  detailRearExhaust: '/src/assets/images/detail_rear_exhaust_1795718475347.jpg',
  detailSeats: '/src/assets/images/detail_seats_racetex_1795718475739.jpg',
} as const;

export const VEHICLE_IDENTITY = {
  brand: 'Porsche',
  model: '911 Carrera GTS',
  generation: 'Geração 992.2',
  year: '2025',
  powertrain: 'T-Hybrid',
  primaryColor: 'Vermelho Carmim',
  secondaryColor: 'Cinza Ardósia Neo',
};

export interface HotspotItem {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  category: string;
  summary: string;
  detailImage: string;
  detailAlt: string;
  focusZoom: number;
}

export interface ShowroomAngle {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  image: string;
  alt: string;
  colorId: 'carmine' | 'slate';
  hotspots: HotspotItem[];
}

export interface PaintOption {
  id: 'carmine' | 'slate';
  name: string;
  swatchHex: string;
  note: string;
}

export const PAINT_OPTIONS: PaintOption[] = [
  {
    id: 'carmine',
    name: 'Vermelho Carmim',
    swatchHex: '#9E1B24',
    note: 'Cor principal · 4 ângulos de estúdio disponíveis',
  },
  {
    id: 'slate',
    name: 'Cinza Ardósia Neo',
    swatchHex: '#7A7872',
    note: 'Cor especial · Vista perspectiva frontal disponível',
  },
];

export const SHOWROOM_ANGLES: ShowroomAngle[] = [
  {
    id: 'perspectiva-frontal',
    label: 'Perspectiva Frontal 3/4',
    shortLabel: 'Perspectiva Frontal',
    description:
      'Proporções clássicas da geração 992.2 com entradas de ar ativas e postura rebaixada em 10 mm pelo PASM Sport.',
    image: VEHICLE_ASSETS.heroCarmine,
    alt: 'Porsche 911 Carrera GTS 2025 em Vermelho Carmim em ângulo perspectiva frontal 3/4',
    colorId: 'carmine',
    hotspots: [
      {
        id: 'headlights-34',
        label: 'Faróis HD Matrix LED',
        x: 41,
        y: 55,
        category: 'Iluminação',
        summary:
          'Assinatura de quatro pontos integrada ao bloco óptico com controle matricial de alta definição capaz de mascarar tráfego à frente.',
        detailImage: VEHICLE_ASSETS.detailHeadlight,
        detailAlt: 'Detalhe do farol HD Matrix LED do Porsche 911 Carrera GTS',
        focusZoom: 1.75,
      },
      {
        id: 'active-louvers-34',
        label: 'Flaps Aerodinâmicos Ativos',
        x: 32,
        y: 69,
        category: 'Aerodinâmica',
        summary:
          'Aletas verticais controladas eletronicamente ajustam o fluxo de ar para os radiadores conforme a demanda térmica do sistema T-Hybrid.',
        detailImage: VEHICLE_ASSETS.angleFrontCarmine,
        detailAlt: 'Vista frontal destacando as entradas de ar com flaps verticais ativos',
        focusZoom: 1.7,
      },
      {
        id: 'wheels-34',
        label: 'Rodas Center-Lock 20"/21"',
        x: 53,
        y: 67,
        category: 'Chassi',
        summary:
          'Rodas forjadas com fixação central em preto acetinado, pneus de alto desempenho e pinças de freio vermelhas sobre discos perfurados.',
        detailImage: VEHICLE_ASSETS.detailWheel,
        detailAlt: 'Detalhe da roda forjada center-lock preta e pinça de freio vermelha',
        focusZoom: 1.85,
      },
      {
        id: 'mirrors-34',
        label: 'Retrovisores SportDesign',
        x: 66,
        y: 47,
        category: 'Aerodinâmica',
        summary:
          'Carcaça otimizada em túnel de vento para reduzir turbulência lateral e preservar o coeficiente aerodinâmico Cx de 0,27.',
        detailImage: VEHICLE_ASSETS.angleSideCarmine,
        detailAlt: 'Perfil lateral exibindo retrovisores SportDesign e linha de teto',
        focusZoom: 1.65,
      },
    ],
  },
  {
    id: 'dianteira',
    label: 'Dianteira Frontal',
    shortLabel: 'Dianteira',
    description:
      'Simetria esculpida com capô alongado, conjunto óptico HD Matrix LED e para-choque redesenhado para resfriamento de alta eficiência.',
    image: VEHICLE_ASSETS.angleFrontCarmine,
    alt: 'Vista frontal simétrica do Porsche 911 Carrera GTS 2025 em Vermelho Carmim',
    colorId: 'carmine',
    hotspots: [
      {
        id: 'frunk-front',
        label: 'Porta-Malas Dianteiro (128 L)',
        x: 50,
        y: 49,
        category: 'Funcionalidade',
        summary:
          'Compartimento frontal de 128 litros (4,5 pés cúbicos) sob o capô de alumínio, complementado pelo espaço atrás dos bancos dianteiros.',
        detailImage: VEHICLE_ASSETS.angleFrontCarmine,
        detailAlt: 'Capô dianteiro do Porsche 911 Carrera GTS',
        focusZoom: 1.6,
      },
      {
        id: 'matrix-front',
        label: 'Conjunto Óptico Matrix LED',
        x: 33,
        y: 51,
        category: 'Iluminação',
        summary:
          'Todas as funções de iluminação concentradas no módulo principal, liberando as tomadas inferiores para admissão de ar.',
        detailImage: VEHICLE_ASSETS.detailHeadlight,
        detailAlt: 'Close-up do farol HD Matrix LED com assinatura de quatro pontos',
        focusZoom: 1.85,
      },
      {
        id: 'intake-front',
        label: 'Grade & Admissão Frontal',
        x: 64,
        y: 67,
        category: 'Arrefecimento',
        summary:
          'Sensores de assistência integrados ao centro do spoiler e entradas laterais direcionando ar frio aos trocadores de calor.',
        detailImage: VEHICLE_ASSETS.angleFrontCarmine,
        detailAlt: 'Tomada de ar inferior com sensores e aletas de refrigeração',
        focusZoom: 1.8,
      },
    ],
  },
  {
    id: 'lateral-esquerda',
    label: 'Lateral Esquerda (Perfil)',
    shortLabel: 'Lateral Esquerda',
    description:
      'A inconfundível linha flyline do 911 com entre-eixos de 2.450 mm, maçanetas embutidas e conjunto misto de rodas 20" na frente e 21" atrás.',
    image: VEHICLE_ASSETS.angleSideCarmine,
    alt: 'Perfil lateral esquerdo do Porsche 911 Carrera GTS 2025 em Vermelho Carmim',
    colorId: 'carmine',
    hotspots: [
      {
        id: 'front-wheel-side',
        label: 'Eixo Dianteiro & Freios',
        x: 26,
        y: 68,
        category: 'Dinâmica',
        summary:
          'Bitola dianteira de 1.602 mm com suspensão PASM Sport eletronicamente adaptativa e discos ventilados perfurados.',
        detailImage: VEHICLE_ASSETS.detailWheel,
        detailAlt: 'Roda forjada center-lock com disco perfurado e pinça vermelha',
        focusZoom: 1.85,
      },
      {
        id: 'mirror-side',
        label: 'Retrovisores & Linha Flyline',
        x: 44,
        y: 45,
        category: 'Design',
        summary:
          'Silhueta contínua de 4.553 mm de comprimento e 1.298 mm de altura, com maçanetas retráteis integradas às portas.',
        detailImage: VEHICLE_ASSETS.angleSideCarmine,
        detailAlt: 'Perfil da porta e retrovisor SportDesign do 911 GTS',
        focusZoom: 1.7,
      },
      {
        id: 'rear-wheel-side',
        label: 'Eixo Traseiro Esterçante',
        x: 74,
        y: 67,
        category: 'Chassi',
        summary:
          'Equipamento de série no Carrera GTS: reduz o raio de giro em baixas velocidades e eleva a estabilidade direcional em curvas rápidas.',
        detailImage: VEHICLE_ASSETS.detailWheel,
        detailAlt: 'Roda traseira de 21 polegadas do Porsche 911 Carrera GTS',
        focusZoom: 1.85,
      },
    ],
  },
  {
    id: 'traseira',
    label: 'Perspectiva Traseira 3/4',
    shortLabel: 'Traseira 3/4',
    description:
      'Para-lamas largos de 1.852 mm, faixa luminosa contínua em LED, grade traseira redesenhada e sistema de escapamento esportivo GTS.',
    image: VEHICLE_ASSETS.angleRearCarmine,
    alt: 'Perspectiva traseira 3/4 do Porsche 911 Carrera GTS 2025 em Vermelho Carmim',
    colorId: 'carmine',
    hotspots: [
      {
        id: 'lightbar-rear',
        label: 'Lanterna Contínua em LED',
        x: 68,
        y: 50,
        category: 'Iluminação',
        summary:
          'Faixa luminosa tridimensional de ponta a ponta com inscrição PORSCHE integrada e emblema 911 Carrera GTS escurecido.',
        detailImage: VEHICLE_ASSETS.detailRearExhaust,
        detailAlt: 'Detalhe da lanterna traseira contínua em LED e escapamento',
        focusZoom: 1.8,
      },
      {
        id: 'decklid-rear',
        label: 'Motor Boxer 3.6 T-Hybrid',
        x: 69,
        y: 39,
        category: 'Powertrain',
        summary:
          'Sob a tampa traseira com aletas verticais trabalha o novo 6 cilindros boxer 3.6 litros com eTurbo elétrico e 541 cv combinados.',
        detailImage: VEHICLE_ASSETS.detailRearExhaust,
        detailAlt: 'Grade traseira de admissão do motor boxer 3.6 T-Hybrid',
        focusZoom: 1.75,
      },
      {
        id: 'exhaust-rear',
        label: 'Escapamento Esportivo GTS',
        x: 68,
        y: 67,
        category: 'Acústica & Aero',
        summary:
          'Difusor traseiro funcional com saídas esportivas dedicadas à sonoridade grave do seis cilindros boxer.',
        detailImage: VEHICLE_ASSETS.detailRearExhaust,
        detailAlt: 'Detalhe das saídas centrais de escape esportivo e difusor traseiro',
        focusZoom: 1.9,
      },
    ],
  },
];

export const SLATE_PREVIEW_ANGLE: ShowroomAngle = {
  id: 'perspectiva-frontal-slate',
  label: 'Perspectiva Frontal 3/4 — Cinza Ardósia Neo',
  shortLabel: 'Perspectiva Frontal',
  description:
    'Acabamento Cinza Ardósia Neo contrastando com as rodas forjadas em preto acetinado e detalhes externos GTS.',
  image: VEHICLE_ASSETS.angleFront34Slate,
  alt: 'Porsche 911 Carrera GTS 2025 em Cinza Ardósia Neo em ângulo perspectiva frontal 3/4',
  colorId: 'slate',
  hotspots: SHOWROOM_ANGLES[0].hotspots,
};

export interface InteriorHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  category: string;
  summary: string;
  detailImage: string;
}

export const INTERIOR_HOTSPOTS: InteriorHotspot[] = [
  {
    id: 'cluster-digital',
    label: 'Painel Digital Curvo 12,65"',
    x: 34,
    y: 45,
    category: 'Instrumentação',
    summary:
      'Na geração 992.2, o quadro de instrumentos passa a ser totalmente digital em tela curva de 12,65 polegadas com até sete modos de visualização.',
    detailImage: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'steering-gt',
    label: 'Volante GT Sport em Race-Tex',
    x: 34,
    y: 55,
    category: 'Ergonomia',
    summary:
      'Revestido em Race-Tex de alta aderência, traz seletor giratório de modos de condução (Normal, Sport, Sport Plus e Wet) e borboletas de troca PDK.',
    detailImage: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'pcm-screen',
    label: 'Central Multimídia PCM 10,9"',
    x: 52,
    y: 50,
    category: 'Conectividade',
    summary:
      'Porsche Communication Management com tela central de alta resolução, Apple CarPlay sem fio e integração nativa a aplicativos de streaming.',
    detailImage: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'sport-chrono',
    label: 'Cronômetro Sport Chrono',
    x: 52,
    y: 38,
    category: 'Performance',
    summary:
      'Item de série no GTS, integra telemetria de pista, controle de largada e resposta instantânea do motor elétrico no câmbio PDK de 8 marchas.',
    detailImage: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'console-pdk',
    label: 'Console Central & Acabamentos',
    x: 51,
    y: 71,
    category: 'Acabamento',
    summary:
      'Comandos táteis de chassi, escapamento e climatização organizados ao redor do console em acabamento escurecido e fibra de carbono fosca.',
    detailImage: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'seats-sport-plus',
    label: 'Bancos Sport Plus em Race-Tex',
    x: 70,
    y: 82,
    category: 'Conforto & Apoio',
    summary:
      'Bancos esportivos com abas laterais pronunciadas em couro, centro em Race-Tex perfurado, costuras em Vermelho Carmim e bordado GTS.',
    detailImage: VEHICLE_ASSETS.detailSeats,
  },
];

export interface SpecRow {
  label: string;
  value: string;
  numericTarget?: number;
  unit?: string;
  decimals?: number;
}

export interface SpecCategory {
  id: string;
  title: string;
  subtitle: string;
  rows: SpecRow[];
}

export const TECHNICAL_SPECS: SpecCategory[] = [
  {
    id: 'powertrain',
    title: 'Motorização & Desempenho',
    subtitle: 'Sistema T-Hybrid 400 V de arquitetura leve sem recarga externa',
    rows: [
      { label: 'Motor a combustão', value: 'Boxer 6 cilindros 3,6 L com eTurbo elétrico' },
      { label: 'Potência do motor a combustão', value: '485 cv (357 kW) a 6.500 rpm' },
      {
        label: 'Potência combinada do sistema',
        value: '541 cv (532 hp / 398 kW)',
        numericTarget: 541,
        unit: 'cv',
      },
      {
        label: 'Torque combinado do sistema',
        value: '610 Nm',
        numericTarget: 610,
        unit: 'Nm',
      },
      { label: 'Motor elétrico integrado ao PDK', value: '41 kW (55 cv) / 150 Nm' },
      { label: 'Bateria de alta tensão', value: 'Íons de lítio 1,9 kWh (400 V)' },
      { label: 'Transmissão', value: 'PDK dupla embreagem de 8 marchas' },
      { label: 'Tração', value: 'Traseira (Carrera GTS Coupé)' },
      { label: 'Rotação máxima do motor', value: '7.500 rpm' },
      {
        label: 'Aceleração 0–100 km/h (Sport Chrono)',
        value: '3,0 s',
        numericTarget: 3.0,
        unit: 's',
        decimals: 1,
      },
      {
        label: 'Velocidade máxima em pista',
        value: '312 km/h',
        numericTarget: 312,
        unit: 'km/h',
      },
    ],
  },
  {
    id: 'dimensions',
    title: 'Dimensões & Capacidades',
    subtitle: 'Dados oficiais do Coupé de tração traseira (padrão DIN / homologação EU)',
    rows: [
      { label: 'Comprimento', value: '4.553 mm', numericTarget: 4553, unit: 'mm' },
      { label: 'Largura (sem espelhos / com espelhos)', value: '1.852 mm / 2.033 mm' },
      { label: 'Altura', value: '1.298 mm', numericTarget: 1298, unit: 'mm' },
      { label: 'Entre-eixos', value: '2.450 mm', numericTarget: 2450, unit: 'mm' },
      { label: 'Bitola dianteira / traseira', value: '1.602 mm / 1.555 mm' },
      { label: 'Coeficiente aerodinâmico (Cx)', value: '0,27' },
      {
        label: 'Porta-malas dianteiro (Frunk)',
        value: '128 L (4,5 pés³)',
        numericTarget: 128,
        unit: 'L',
      },
      { label: 'Compartimento traseiro', value: 'Encostos rebatíveis atrás dos bancos' },
      { label: 'Capacidade do tanque de combustível', value: '90 L', numericTarget: 90, unit: 'L' },
    ],
  },
  {
    id: 'consumption',
    title: 'Combustível & Consumo (WLTP)',
    subtitle: 'Valores declarados no ciclo europeu WLTP sujeitos a variações de mercado',
    rows: [
      { label: 'Combustível', value: 'Gasolina de alta octanagem (sistema híbrido leve T-Hybrid)' },
      {
        label: 'Consumo combinado (WLTP)',
        value: '10,5 L/100 km',
        numericTarget: 10.5,
        unit: 'L/100 km',
        decimals: 1,
      },
      { label: 'Ciclo urbano / baixa velocidade', value: '17,4 L/100 km' },
      { label: 'Ciclo rodoviário / extra-alto', value: '9,2 L/100 km' },
      { label: 'Emissões de CO₂ combinadas (WLTP)', value: '238 – 251 g/km' },
    ],
  },
  {
    id: 'equipment',
    title: 'Equipamentos & Segurança',
    subtitle: 'Recursos dinâmicos de série e assistências ativas da geração 992.2',
    rows: [
      { label: 'Suspensão', value: 'PASM Sport adaptativa (-10 mm na altura de rodagem)' },
      { label: 'Eixo traseiro', value: 'Esterçamento ativo do eixo traseiro de série' },
      { label: 'Iluminação frontal', value: 'Faróis HD Matrix LED com facho adaptativo por pixel' },
      { label: 'Frenagem autônoma', value: 'Warn and Brake Assist com detecção de pedestres e ciclistas' },
      { label: 'Assistência de faixa', value: 'Lane Keep Assist e Lane Change Assist (ponto cego)' },
      { label: 'Estacionamento', value: 'ParkAssist dianteiro e traseiro com câmera Surround View 360°' },
      { label: 'Controle dinâmico', value: 'Porsche Stability Management (PSM) integrado ao T-Hybrid' },
      { label: 'Monitoramento do condutor', value: 'Attention Assist (detecção de fadiga)' },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'detalhes';
  categoryLabel: string;
  caption: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero',
    title: 'Silhueta 992.2 em Vermelho Carmim',
    category: 'exterior',
    categoryLabel: 'Exterior',
    caption: 'Proporções clássicas em ângulo perspectiva frontal sob iluminação arquitetônica.',
    image: VEHICLE_ASSETS.heroCarmine,
  },
  {
    id: 'gal-front',
    title: 'Dianteira Simétrica & Flaps Ativos',
    category: 'exterior',
    categoryLabel: 'Exterior',
    caption: 'Aletas verticais ativas nas entradas de ar e capô esculpido com emblema Porsche.',
    image: VEHICLE_ASSETS.angleFrontCarmine,
  },
  {
    id: 'gal-side',
    title: 'Perfil Lateral & Flyline',
    category: 'exterior',
    categoryLabel: 'Exterior',
    caption: 'Entre-eixos de 2.450 mm e rodas escalonadas de 20 polegadas na dianteira e 21 na traseira.',
    image: VEHICLE_ASSETS.angleSideCarmine,
  },
  {
    id: 'gal-rear',
    title: 'Traseira 3/4 & Faixa Luminosa',
    category: 'exterior',
    categoryLabel: 'Exterior',
    caption: 'Lanterna contínua em LED, para-lamas alargados e difusor aerodinâmico traseiro.',
    image: VEHICLE_ASSETS.angleRearCarmine,
  },
  {
    id: 'gal-slate',
    title: 'Configuração Cinza Ardósia Neo',
    category: 'exterior',
    categoryLabel: 'Exterior',
    caption: 'Acabamento alternativo em Cinza Ardósia Neo no mesmo estúdio de concreto.',
    image: VEHICLE_ASSETS.angleFront34Slate,
  },
  {
    id: 'gal-cockpit',
    title: 'Cockpit Digital & Volante GT Sport',
    category: 'interior',
    categoryLabel: 'Interior',
    caption: 'Painel curvo de 12,65", tela PCM de 10,9" e cronômetro Sport Chrono no topo do painel.',
    image: VEHICLE_ASSETS.interiorCockpit,
  },
  {
    id: 'gal-seats',
    title: 'Bancos Sport Plus em Race-Tex',
    category: 'interior',
    categoryLabel: 'Interior',
    caption: 'Couro liso, centro em Race-Tex perfurado, costura contrastante e emblema GTS bordado.',
    image: VEHICLE_ASSETS.detailSeats,
  },
  {
    id: 'gal-headlight',
    title: 'Óptica HD Matrix LED',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    caption: 'Assinatura luminosa de quatro pontos integrada ao bloco óptico de alta precisão.',
    image: VEHICLE_ASSETS.detailHeadlight,
  },
  {
    id: 'gal-wheel',
    title: 'Roda Forjada Center-Lock 21"',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    caption: 'Fixação central em preto acetinado, disco perfurado e pinça de freio vermelha.',
    image: VEHICLE_ASSETS.detailWheel,
  },
  {
    id: 'gal-exhaust',
    title: 'Saídas Esportivas & Difusor GTS',
    category: 'detalhes',
    categoryLabel: 'Detalhes',
    caption: 'Conjunto de escapamento esportivo central e lanterna traseira contínua.',
    image: VEHICLE_ASSETS.detailRearExhaust,
  },
];
