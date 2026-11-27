import type { ProjectArea } from "./projects";

export type CaseMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  format: string;
};

export type EditorialCase = {
  slug: string;
  title: string;
  category: string;
  areas: ProjectArea[];
  status: "draft" | "published";
  logo: string;
  introduction: string;
  contextHeading: string;
  approachHeading: string;
  campaignsHeading: string;
  context: string;
  challenge: string;
  contribution: string;
  approach: string[];
  campaigns: string[];
  products?: string[];
  productNote?: string;
  delivery: string;
  media: CaseMedia[];
};

// A logo identifies the client; it is never used as evidence of a finished campaign.
// Only cases with real work samples are published.
export const editorialCases: EditorialCase[] = [
  {
    slug: "tenri",
    title: "Tenri",
    category: "Packaging, Art Direction & Social Media",
    areas: ["Packaging", "Social Media & Advertising"],
    status: "published",
    logo: "/clients/logos/Tenri.png",
    introduction: "Tradição de família, variedade de produtos e comunicação para diferentes pontos de contato.",
    contextHeading: "Do Japão ao Vale do Ribeira.",
    approachHeading: "História, produto e ponto de venda.",
    campaignsHeading: "Da embalagem ao outdoor.",
    context: "Fundada em 1994 em Jacupiranga, a Tenri atua no Vale do Ribeira com uma linha de pães e produtos sazonais. Sua história e a presença no comércio local orientam a comunicação institucional e de produto.",
    challenge: "Articular origem, variedade e posicionamento comercial em embalagens, peças digitais e mídia externa, sem tratar todos os produtos da mesma maneira.",
    contribution: "Direção de arte, design de embalagens, campanhas institucionais, divulgação de produtos e comunicação digital.",
    approach: [
      "A narrativa institucional parte da história da marca e de sua presença no Vale do Ribeira.",
      "As campanhas de produto organizam diferentes itens e ocasiões de consumo para o público final e para negócios.",
      "A linguagem visual precisa funcionar em embalagem, redes sociais e mídia externa, respeitando as exigências de cada formato.",
    ],
    campaigns: [
      "Uma história que começou no Japão e ganhou o Vale do Ribeira",
      "Qual é o seu pão preferido?",
      "Tenri para o seu negócio",
      "Por que escolher a Tenri?",
      "Alguns lanches viram memória",
      "Escolher a Tenri é escolher uma história que continua em movimento",
      "Outdoor da linha de panetones",
    ],
    products: [
      "Shoku-pan", "Pão de Forma Tradicional", "Pão Integral", "Pão de Milho",
      "Pão Sovado", "Pão para Hambúrguer", "Pão para Hot Dog",
      "Bisnaguinhas", "Massa para Pizza", "Panetones",
    ],
    productNote: "Produtos divulgados no projeto. A fotografia da linha de panetones não identifica individualmente a autoria de cada embalagem.",
    delivery: "Embalagens, campanhas institucionais e comerciais, peças digitais e mídia externa.",
    media: [
      { src: "/clients/Clientes/Tenri_embalagem.png", alt: "Linha de panetones Tenri com embalagens de diferentes sabores", width: 1672, height: 941, caption: "Linha de panetones e suas embalagens.", format: "wide" },
      { src: "/clients/Clientes/Tenri_Instagram.png", alt: "Captura do perfil da Tenri no Instagram com destaques e publicações", width: 1222, height: 911, caption: "Presença da marca e comunicação digital no Instagram; captura do perfil, sem atribuição de resultados.", format: "profile" },
      { src: "/clients/Clientes/Tenri_Outdoor.png", alt: "Peça horizontal da Tenri para divulgação dos panetones", width: 1575, height: 521, caption: "Arte para mídia externa da linha de panetones.", format: "outdoor" },
    ],
  },
  {
    slug: "familia-galera",
    title: "Família Galera Supermercados",
    category: "Retail Design & Social Media",
    areas: ["Social Media & Advertising"],
    status: "published",
    logo: "/clients/logos/MercadoGalera.png",
    introduction: "Comunicação promocional recorrente para um varejo que muda de oferta, público e ritmo ao longo da semana.",
    contextHeading: "Uma semana, muitas campanhas.",
    approachHeading: "Preço e produto em primeiro plano.",
    campaignsHeading: "O ritmo das ofertas.",
    context: "O calendário do supermercado reúne ofertas diárias, ações de categoria e datas de grande movimento comercial.",
    challenge: "Manter preço e produto fáceis de localizar sem perder a identidade de cada campanha, em formatos e frequências diferentes.",
    contribution: "Direção visual, design promocional, hierarquia de ofertas e adaptação de peças para canais e formatos diversos.",
    approach: [
      "Organização de preço, produto e chamada em uma hierarquia de leitura imediata.",
      "Diferenciação cromática entre campanhas para facilitar o reconhecimento das ações recorrentes.",
      "Adaptação da mesma lógica visual para campanhas diárias, festivais e datas especiais.",
    ],
    campaigns: [
      "Segunda da Economia", "Terça do Preço Baixo", "Quarta Maluca", "Quinta Verde",
      "Sexta Turbo", "Sábado do Chefe", "Hora Maluca", "Dia G", "Black Friday",
      "Festivais de produtos", "Açougue, padaria e hortifrúti",
    ],
    delivery: "Sistema de peças promocionais para campanhas recorrentes e sazonais, com variações por categoria de produto e formato de publicação.",
    media: [
      { src: "/clients/Clientes/Galera_Conteudo.png", alt: "Seleção de publicações do Família Galera com produtos, equipe e campanhas", width: 1526, height: 920, caption: "Conteúdos e campanhas publicados pela marca.", format: "wide" },
      { src: "/clients/Clientes/Galera_Seguidores.png", alt: "Captura do perfil do Família Galera no Instagram", width: 882, height: 411, caption: "Registro da presença digital; os números exibidos na captura não representam resultados atribuídos ao projeto.", format: "profile" },
    ],
  },
  {
    slug: "bonsai",
    title: "Supermercados Bonsai",
    category: "Advertising & Retail Design",
    areas: ["Social Media & Advertising"],
    status: "published",
    logo: "/clients/logos/MercadoBonsai.png",
    introduction: "Campanhas comerciais contínuas para duas unidades, com uma linguagem reconhecível em diferentes ações.",
    contextHeading: "Duas unidades, uma linguagem.",
    approachHeading: "Consistência em cada campanha.",
    campaignsHeading: "Ofertas, datas e ações locais.",
    context: "A comunicação do Bonsai acompanha ofertas semanais, datas promocionais e ações locais em Registro e Pariquera-Açu.",
    challenge: "Dar unidade visual a campanhas de duração e formato variados, preservando a clareza das informações comerciais em cada unidade.",
    contribution: "Design publicitário, encartes, campanhas de varejo e adaptação de peças para Registro e Pariquera-Açu.",
    approach: [
      "Uma estrutura de informação consistente para ofertas, chamadas e identificação da unidade.",
      "Variações visuais para aniversário, ações de fim de semana e campanhas de maior intensidade comercial.",
      "Desdobramento das peças para os canais e contextos de cada loja.",
    ],
    campaigns: [
      "Aniversário de 10 anos", "Encartes promocionais", "Campanhas de final de semana",
      "Black Friday", "Dia D", "Degustações", "Registro e Pariquera-Açu",
    ],
    delivery: "Conjunto de campanhas, encartes e adaptações locais para a comunicação comercial recorrente.",
    media: [
      { src: "/clients/Clientes/Bonsai_Conteudo.png", alt: "Seleção de campanhas e ofertas do Supermercados Bonsai", width: 1505, height: 753, caption: "Campanhas promocionais e conteúdos para as unidades do Bonsai.", format: "wide" },
      { src: "/clients/Clientes/Bonsai_Seguidores.png", alt: "Captura do perfil do Supermercados Bonsai no Instagram", width: 1040, height: 407, caption: "Registro da presença digital; os números exibidos na captura não representam resultados atribuídos ao projeto.", format: "profile" },
    ],
  },
  {
    slug: "duu-horse",
    title: "Duu Horse",
    category: "Food Marketing & Art Direction",
    areas: ["Social Media & Advertising"],
    status: "published",
    logo: "/clients/logos/DuuHorse.png",
    introduction: "Composições gastronômicas e campanhas que levam o produto para conversas do cotidiano.",
    contextHeading: "O produto abre a conversa.",
    approachHeading: "Fotografia, composição e oferta.",
    campaignsHeading: "Da pizza ao futebol.",
    context: "A comunicação da marca combina apelo visual dos alimentos, ofertas comerciais e assuntos que mobilizam o público, como futebol e aniversário.",
    challenge: "Criar peças com personalidade sem perder a leitura da oferta e o protagonismo da fotografia gastronômica.",
    contribution: "Direção de arte, fotomanipulação, composições publicitárias, carrosséis e conteúdos interativos.",
    approach: [
      "A fotografia do produto conduz a composição e sustenta a identidade das campanhas.",
      "Ações temáticas e interativas aproximam a comunicação dos interesses do público.",
      "Carrosséis organizam escolhas e etapas, como na proposta Monte sua pizza.",
    ],
    campaigns: [
      "Campanhas comerciais", "Campanhas relacionadas a futebol", "Monte sua pizza",
      "Aniversário", "Conteúdos interativos",
    ],
    delivery: "Peças gastronômicas e publicitárias, carrossel, campanhas temáticas e composições para comunicação digital.",
    media: [
      { src: "/clients/Clientes/DuuHorse_Conteudo.png", alt: "Seleção de conteúdos gastronômicos e campanhas da Duu Horse", width: 1426, height: 751, caption: "Conteúdos gastronômicos, campanhas temáticas e interação com o público.", format: "wide" },
      { src: "/clients/Clientes/DuuHorse01.jpg", alt: "Pizzas da Duu Horse fotografadas sobre pratos de madeira", width: 2667, height: 4000, caption: "Fotografia gastronômica da Duu Horse.", format: "portrait" },
      { src: "/clients/Clientes/DuuHorse02.jpg", alt: "Fatia de pizza da Duu Horse sendo servida", width: 2667, height: 4000, caption: "Detalhe de produto para a comunicação gastronômica.", format: "portrait" },
    ],
  },
  {
    slug: "menile",
    title: "Menile Energia Solar",
    category: "Advertising & Educational Content",
    areas: ["Social Media & Advertising"],
    status: "published",
    logo: "/clients/logos/Menile.png",
    introduction: "Informação técnica sobre energia solar traduzida em comunicação visual clara para quem está decidindo investir.",
    contextHeading: "Clareza para uma decisão técnica.",
    approachHeading: "Explicar antes de oferecer.",
    campaignsHeading: "Conteúdo e campanha comercial.",
    context: "O projeto reúne divulgação comercial, apresentação de soluções e conteúdos educativos sobre uso e economia de energia.",
    challenge: "Explicar kits, modalidades de energia solar e pós-venda sem transformar a comunicação em uma sequência de termos técnicos.",
    contribution: "Direção visual, design publicitário, carrosséis educativos e campanhas comerciais.",
    approach: [
      "Conteúdos educativos partem de dúvidas práticas do público e organizam a informação em etapas.",
      "As peças comerciais distinguem oferta, produto e benefício sem prometer resultados não documentados.",
      "A apresentação visual precisa servir tanto à leitura rápida quanto à explicação de temas como energia híbrida e pós-venda.",
    ],
    campaigns: [
      "Black Friday", "Kits solares Intelbras", "Economia de energia",
      "Energia solar híbrida", "Pós-venda", "Carrosséis educativos",
    ],
    delivery: "Campanhas comerciais e séries educativas em formatos digitais.",
    media: [
      { src: "/clients/Clientes/Menile_Conteudo.png", alt: "Seleção de publicações educativas e comerciais da Menile Energia Solar", width: 1460, height: 723, caption: "Conteúdos educativos e comunicação comercial sobre energia solar.", format: "wide" },
      { src: "/clients/Clientes/Menile_Perfil.png", alt: "Captura do perfil da Menile Energia Solar no Instagram", width: 1459, height: 837, caption: "Apresentação do perfil e da comunicação digital; captura sem atribuição de resultados.", format: "profile" },
    ],
  },
];

export const complementaryWork = [
  {
    title: "CSR Segurança",
    logo: "/clients/logos/CSR.png",
    description: "Comunicação institucional, campanhas de prevenção e projeto de site para segurança residencial e empresarial.",
  },
  {
    title: "RWR Pré-Fabricadas",
    description: "Comunicação B2B sobre construção pré-fabricada, aplicações industriais e rurais e carrosséis informativos.",
  },
  {
    title: "Super Cérebro",
    description: "Comunicação educacional, conteúdos sobre desenvolvimento cognitivo e campanhas institucionais e comemorativas.",
  },
  {
    title: "Cugler",
    logo: "/clients/logos/Cugler.png",
    description: "Design de embalagens e social media.",
  },
  {
    title: "Agência Colapso",
    logo: "/clients/COLAPSO.png",
    description: "Planejamento editorial, direção visual, desenvolvimento de peças e atendimento.",
  },
];

export const additionalClients = [
  "GSC Wear", "Comprei Gostei", "Adega Família Galera", "Expand Telecom",
];
