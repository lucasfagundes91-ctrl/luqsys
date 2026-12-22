import Link from "next/link";
import { MontadorCombo } from "./_components/MontadorCombo";
import { ContactInfo } from "./_components/ContactInfo";
import { Parallax, Revelar } from "./_components/Movimento";
import { JanelaNavegador, Celular } from "./_components/Molduras";

type Produto = {
  slug: string;
  nome: string;
  icone: string;
  tagline: string;
  preco: string;
  precoDe?: string;
  badge?: string;
  appUrl?: string;
  semTrial?: boolean;
  semDemo?: boolean; // sem sandbox publico: mostra so o trial, sem "Ver demo"
  demoUrl?: string;  // demo em outro endereco (deploy separado)
  emBreve?: boolean;
  externo?: string; // projeto aberto: card leva direto pro app, sem página interna
  gratis?: boolean; // some o "/mês" e troca trial/demo por "Acessar grátis"
  aPartirDe?: boolean; // sistema com vários planos: o card mostra o de entrada
};


type Trilha = {
  id: string;
  emoji: string;
  titulo: string;
  subtitulo: string;
  produtos: Produto[];
};

const trilhas: Trilha[] = [
  {
    id: "negocio",
    emoji: "🏪",
    titulo: "Para seu negócio",
    subtitulo: "Operação do dia a dia — vender, comprar, construir, controlar",
    produtos: [
      {
        slug: "pdvpro",
        nome: "PDV Pro",
        icone: "🛒",
        tagline: "PDV + ERP completo pra loja física",
        preco: "R$ 249",
        aPartirDe: true,
        // a demo dele mora em outro deploy: o endereco principal e a producao
        // de uma loja real, e o sistema roda uma loja por instalacao
        demoUrl: "https://demo.pdvpro.luqsys.com.br/",
      },
      {
        slug: "shoppro",
        nome: "ShopPro",
        icone: "🛍️",
        tagline: "Site de e-commerce próprio integrado ao PDV — add-on do PDV Pro",
        preco: "+R$ 199",
        badge: "add-on PDV",
        semTrial: true,
      },
      {
        slug: "farmpro",
        nome: "FarmPro",
        icone: "🌾",
        tagline: "Gestão da fazenda: notas, livro caixa, folha, LCDPR",
        preco: "R$ 119",
        aPartirDe: true,
      },
      {
        slug: "silopro",
        nome: "SiloPro",
        icone: "⚖️",
        tagline: "Pesagem de silo: cada caminhão de milho e soja em tempo real",
        preco: "R$ 99",
        badge: "novo",
        appUrl: "https://silopro.luqsys.com.br",
      },
      {
        slug: "obraspro",
        nome: "ObrasPro",
        icone: "🏗️",
        tagline: "Controle financeiro de obras por etapa",
        preco: "R$ 119",
        aPartirDe: true,
        precoDe: "R$ 149",
      },
      {
        slug: "solarpro",
        nome: "SolarPro",
        icone: "☀️",
        tagline: "Gestão pra integrador de energia solar",
        preco: "R$ 89",
        aPartirDe: true,
        precoDe: "R$ 119",
      },
      {
        slug: "carregapro",
        nome: "CarregaPro",
        icone: "⚡",
        tagline: "Gestão de eletroposto OCPP 1.6 J + 2.0.1 — sem comissão de plataforma",
        preco: "R$ 49",
        aPartirDe: true,
        badge: "novo",
      },
      {
        slug: "pedrapro",
        nome: "PedraPro",
        icone: "🪨",
        tagline: "Gestão de marmoraria: caixa PJ/PF, vendas com margem, equipe e chapas",
        preco: "R$ 199",
        badge: "novo",
        appUrl: "https://pedrapro.luqsys.com.br",
      },
      {
        slug: "chopepro",
        nome: "ChopePro",
        icone: "🍺",
        tagline: "Distribuidora de chope: pedido do vendedor no celular, barris, chopeiras e cobrança no WhatsApp",
        preco: "R$ 199",
        badge: "novo",
        appUrl: "https://chopepro.luqsys.com.br",
        semTrial: true,
        semDemo: true,
      },
      {
        slug: "botapro",
        nome: "BotaPro",
        icone: "🥾",
        tagline: "ERP pra indústria de calçado: custo do par, grade e produção",
        preco: "R$ 149",
        aPartirDe: true,
        badge: "novo",
        appUrl: "https://botapro.luqsys.com.br",
      },
      {
        slug: "comparabot",
        nome: "ComparaBot",
        icone: "🧾",
        tagline:
          "Manda foto de 2 a 5 orçamentos no WhatsApp e ele diz qual fornecedor é mais barato, item a item",
        preco: "R$ 9",
        badge: "3 grátis por mês",
        semTrial: true,
      },
      {
        slug: "aluguelpro",
        nome: "AluguelPro",
        icone: "🏠",
        tagline: "Administração de imóveis e aluguéis",
        preco: "R$ 99",
        aPartirDe: true,
      },
      {
        slug: "frotapro",
        nome: "FrotaPro",
        icone: "🚚",
        tagline: "Gestão de frota PME com IPVA, seguro e manutenção",
        preco: "R$ 129",
        aPartirDe: true,
        badge: "novo",
      },
      {
        slug: "vigiapro",
        nome: "VigiaPro",
        icone: "📹",
        tagline:
          "Suas câmeras avisam no WhatsApp quando aparece gente, carro ou animal — com a foto do momento",
        preco: "R$ 99",
        aPartirDe: true,
        badge: "com instalação",
        // sem trial: a venda passa por mini PC no local e instalação. Mas a
        // demo mora num deploy próprio — o endereço principal é a produção
        // com as câmeras da fazenda, da empresa e da casa.
        semTrial: true,
        demoUrl: "https://demo.vigiapro.luqsys.com.br/",
      },
      {
        slug: "adspro",
        nome: "AdsPro",
        icone: "📣",
        tagline: "Crie anúncios no Meta (Facebook + Instagram) com IA — ou deixa que a gente faz",
        preco: "R$ 199",
        aPartirDe: true,
        badge: "ou gestão R$ 499",
        appUrl: "https://adspro.luqsys.com.br",
        semTrial: true,
        demoUrl: "https://demo.adspro.luqsys.com.br/",
      },
      {
        slug: "agendapro",
        nome: "AgendaPro",
        icone: "📅",
        tagline: "Auto-agendamento online pro seu negócio (arena, barbearia, lavagem, salão...)",
        preco: "R$ 99",
        badge: "novo",
        appUrl: "https://agendapro.luqsys.com.br",
      },
      {
        slug: "sorripro",
        nome: "SorriPro",
        icone: "🦷",
        tagline: "Clínica odontológica inteira: agenda, prontuário, odontograma e portal do paciente",
        preco: "R$ 49",
        badge: "novo",
        appUrl: "https://sorripro.luqsys.com.br",
      },
      {
        slug: "bapflow",
        nome: "BAP Flow",
        icone: "💈",
        tagline: "Barbearia completa: agenda online, comanda, comissão, metas por barbeiro e clube",
        preco: "R$ 99,99",
        badge: "novo",
        appUrl: "https://bapflow.luqsys.com.br",
      },
      {
        slug: "comandapro",
        nome: "ComandaPro",
        icone: "🍽️",
        tagline: "Gestão pra restaurante e bar: comandas, cardápio, cozinha e NFC-e",
        preco: "R$ 99",
        badge: "novo",
        appUrl: "https://comandapro.luqsys.com.br",
        // a demo dele mora em outro deploy: o endereco principal e a producao
        // de um cliente real, e o sistema roda uma casa por instalacao
        demoUrl: "https://demo.comandapro.luqsys.com.br/",
      },
      {
        slug: "rotinapro",
        nome: "RotinaPro",
        icone: "📋",
        tagline: "Checklists e rotinas operacionais multi-unidade com IA que compara foto-padrão",
        preco: "R$ 49",
        aPartirDe: true,
        badge: "novo",
        appUrl: "https://rotinapro.luqsys.com.br",
      },
    ],
  },
  {
    id: "conformidade",
    emoji: "🧾",
    titulo: "RH & Conformidade",
    subtitulo: "Funcionários, ponto e contabilidade — sem dor de cabeça com a lei",
    produtos: [
      {
        slug: "horapro",
        nome: "HoraPro",
        icone: "⏱️",
        tagline: "Ponto eletrônico REP-P (Portaria 671/2021)",
        preco: "R$ 39",
        aPartirDe: true,
      },
      {
        slug: "contabilidadepro",
        nome: "ContabilidadePro",
        icone: "📊",
        tagline: "Software + acompanhamento contábil humano",
        preco: "R$ 199",
        aPartirDe: true,
      },
    ],
  },
  {
    id: "financas",
    emoji: "💰",
    titulo: "Suas finanças",
    subtitulo: "Controle pessoal e da família, no app e no WhatsApp",
    produtos: [
      {
        slug: "bankpro",
        nome: "BankPro",
        icone: "🏦",
        tagline: "Gestão financeira pessoal com IA e WhatsApp",
        preco: "R$ 49",
        aPartirDe: true,
        badge: "app + WhatsApp",
      },
    ],
  },
  {
    id: "viagens",
    emoji: "✈️",
    titulo: "Suas viagens",
    subtitulo: "Planejar com IA e voar mais barato com milhas",
    produtos: [
      {
        // MilhasPro virou parte daqui na fusão: os dois domínios servem o mesmo
        // app. Dois cards vendiam duas assinaturas do mesmo produto.
        slug: "viagempro",
        nome: "ViagemPro",
        icone: "🧳",
        tagline:
          "Viagem inteira num lugar: roteiro com IA, comparador de transporte e busca de passagem em milhas (Smiles, TudoAzul)",
        preco: "R$ 99",
      },
    ],
  },
  {
    id: "carreira",
    emoji: "🔄",
    titulo: "Sua carreira",
    subtitulo: "Pra quem já trabalha e está pensando em mudar de rumo",
    produtos: [
      {
        slug: "falapro",
        nome: "FalaPro",
        icone: "🗣️",
        tagline:
          "Inglês do zero, falando desde a primeira aula — você fala e é corrigido palavra por palavra, com dica em português",
        preco: "R$ 49",
        badge: "novo",
        appUrl: "https://falapro.luqsys.com.br",
      },
      {
        slug: "livropro",
        nome: "LivroPro",
        icone: "🎧",
        tagline:
          "Seu livro vira episódio de podcast pra ouvir dirigindo — sobe o PDF, o episódio cai no seu app de podcast",
        preco: "R$ 49",
        badge: "novo",
        appUrl: "https://livropro.luqsys.com.br",
      },
      {
        slug: "virada",
        nome: "Virada",
        icone: "🔄",
        tagline:
          "Teste de transição de carreira: o questionário é grátis, e o relatório completo — escrito por IA em cima das suas respostas — é pago uma vez só",
        preco: "R$ 47 / relatório",
        badge: "teste grátis",
        externo: "https://virada.luqsys.com.br",
      },
    ],
  },
];

// Sistemas com landing própria em /p/<slug> — o "site do produto", sem menu
// da Luqsys. O card da home leva pra lá; quem ainda não tem cai na página
// curta em /<slug>.
const LANDING_PROPRIA = new Set([
  "agendapro", "aluguelpro", "bankpro", "botapro", "carregapro", "comandapro",
  "comparabot", "contabilidadepro", "farmpro", "frotapro", "horapro",
  "livropro", "obraspro", "pdvpro", "rotinapro", "shoppro", "silopro",
  "solarpro", "sorripro", "viagempro", "vigiapro",
]);

function siteDoSistema(p: Produto) {
  if (p.externo) return p.externo;
  return LANDING_PROPRIA.has(p.slug) ? `/p/${p.slug}` : `/${p.slug}`;
}

const WHATS = "https://wa.me/5545991077788";
const whatsSobMedida = `${WHATS}?text=${encodeURIComponent(
  "Oi Lucas, quero um sistema pra minha empresa. Hoje eu preciso de:",
)}`;

// Dois jeitos de pagar o sob medida (decisão do Lucas, 15/10/2026): o preço
// cheio entrega o código pro cliente; com o código ficando na Luqsys sai pela
// metade, porque a base pode ser reaproveitada pra outros clientes. A
// Adaptação não entra nisso: ela já parte de um sistema que é da Luqsys.
type Faixa = {
  nome: string;
  preco: string;
  precoLuqsys?: string;
  prazo: string;
  texto: string;
  itens: string[];
  destaque: boolean;
};

// O que já roda de verdade — a prova de que sabemos fazer. Só fato conferido:
// os números da Luvan são os da página do AluguelPro (contados por
// proprietário do tenant real, sem dados de teste).
const provas = [
  {
    icone: "🛒",
    titulo: "Varejo",
    tela: "/prints/pdvpro-2.jpg",
    sistema: "PDV Pro",
    texto: "Lojas físicas vendendo, emitindo NFC-e e passando cartão no caixa todo dia.",
  },
  {
    icone: "🏠",
    titulo: "Imobiliária",
    tela: "/prints/aluguelpro-3.jpg",
    sistema: "AluguelPro",
    texto: "38 imóveis e 31 contratos ativos — cobrança, repasse e recibo saindo sozinhos.",
  },
  {
    icone: "🌾",
    titulo: "Fazenda e silo",
    tela: "/prints/silopro-0.jpg",
    sistema: "SiloPro",
    texto: "Notas, livro caixa, folha e cada caminhão de grão pesado em tempo real.",
  },
  {
    icone: "☀️",
    titulo: "Energia solar",
    tela: "/prints/solarpro-1.jpg",
    sistema: "SolarPro",
    texto: "A fatura da distribuidora vira cobrança com a economia de cada cliente.",
  },
];

// Quem usa de verdade, todo dia. Só empresa que já aparece no site ou que é
// da própria família — cliente externo só entra com autorização.
const quemUsa = [
  { nome: "Luqui Brinquedos", sistema: "PDV Pro" },
  { nome: "Casa dos Plásticos", sistema: "PDV Pro" },
  { nome: "Luvan Negócios Imobiliários", sistema: "AluguelPro" },
  { nome: "Fazenda Fagundes", sistema: "FarmPro + SiloPro" },
  { nome: "Usinas Fagundes", sistema: "SolarPro" },
];

// Vitrine "por dentro": telas das demos (dados fictícios), as mesmas que já
// estão nas páginas de cada sistema.
const vitrine = [
  { slug: "farmpro", nome: "FarmPro", tela: "/prints/farmpro-1.jpg", legenda: "Relatório por talhão e safra" },
  { slug: "obraspro", nome: "ObrasPro", tela: "/telas/obraspro.jpg", legenda: "Obra com gasto por etapa" },
  { slug: "horapro", nome: "HoraPro", tela: "/telas/horapro.jpg", legenda: "Painel do dia do ponto" },
  { slug: "comandapro", nome: "ComandaPro", tela: "/prints/comandapro-0.jpg", legenda: "Salão com as comandas abertas" },
  { slug: "frotapro", nome: "FrotaPro", tela: "/telas/frotapro.jpg", legenda: "Painel da frota" },
  { slug: "rotinapro", nome: "RotinaPro", tela: "/telas/rotinapro.jpg", legenda: "Ranking das unidades e conformidade" },
  { slug: "agendapro", nome: "AgendaPro", tela: "/prints/agendapro-0.jpg", legenda: "Painel da agenda" },
  { slug: "viagempro", nome: "ViagemPro", tela: "/prints/viagempro-0.jpg", legenda: "Suas viagens, com o roteiro pronto" },
];

// Miniatura do card na grade: tela da demo (public/telas/mini, gerada das
// prints de cada sistema) e ícone do app (public/apps). Quem não tem cai no
// emoji.
const COM_TELA = new Set([
  "agendapro", "aluguelpro", "bankpro", "botapro", "carregapro", "comandapro",
  "comparabot", "contabilidadepro", "farmpro", "frotapro", "horapro",
  "obraspro", "pdvpro", "rotinapro", "shoppro", "silopro", "solarpro",
  "sorripro", "viagempro", "vigiapro",
]);
const COM_ICONE = new Set([
  "adspro", "agendapro", "aluguelpro", "bankpro", "bapflow", "botapro",
  "carregapro", "comandapro", "contabilidadepro", "farmpro", "frotapro",
  "horapro", "obraspro", "pdvpro", "rotinapro", "silopro", "solarpro",
  "sorripro", "viagempro", "vigiapro", "virada",
]);

const passos = [
  {
    n: "1",
    titulo: "Você conta como trabalha",
    texto:
      "Uma conversa no WhatsApp ou presencial. Planilha, caderno, foto do papel que circula hoje — tudo serve. Não custa nada.",
  },
  {
    n: "2",
    titulo: "Proposta com preço fechado",
    texto:
      "Em até 3 dias úteis você recebe o que o sistema vai fazer, o prazo e o valor. Sem hora técnica correndo.",
  },
  {
    n: "3",
    titulo: "Entrega por etapas",
    texto:
      "A cada 1 ou 2 semanas tem uma parte nova funcionando pra você usar e dizer o que mudar. Nada de sumir 3 meses.",
  },
  {
    n: "4",
    titulo: "No ar e com suporte",
    texto:
      "Hospedagem, backup, segurança e ajustes ficam com a gente. Funciona no computador e no celular, como app.",
  },
];

const precos: Faixa[] = [
  {
    nome: "Adaptação",
    preco: "R$ 1.500",
    prazo: "1 a 2 semanas",
    texto:
      "Um dos nossos sistemas prontos, ajustado ao seu jeito: campos, relatórios, regras e a sua marca.",
    itens: [
      "Parte de um sistema que já roda",
      "Importação da sua planilha",
      "Mais a mensalidade do sistema",
    ],
    destaque: false,
  },
  {
    nome: "Sob medida",
    preco: "R$ 6.000",
    precoLuqsys: "R$ 3.000",
    prazo: "3 a 6 semanas",
    texto:
      "Sistema feito do zero pro processo da sua empresa, com o que você precisa e nada do que não usa.",
    itens: [
      "Cadastros, telas e relatórios próprios",
      "Login por usuário e permissões",
      "Avisos e envio pelo WhatsApp",
      "Funciona no celular como app",
    ],
    destaque: true,
  },
  {
    nome: "Projeto completo",
    preco: "R$ 15.000",
    precoLuqsys: "R$ 7.500",
    prazo: "a combinar",
    texto:
      "Vários setores conversando e integrações com o que você já usa.",
    itens: [
      "Nota fiscal (NF-e, NFC-e)",
      "Banco, Pix e boleto",
      "Balança, maquininha, câmeras",
      "Leitura de documentos com IA",
    ],
    destaque: false,
  },
];

const perguntas = [
  {
    p: "Por que é mais barato que uma software house?",
    r: "Porque quase nada começa do zero. Login, permissões, nota fiscal, cobrança, WhatsApp e leitura de documento por IA já existem e rodam nos nossos sistemas. O seu projeto paga só o que é dele.",
  },
  {
    p: "E depois de pronto, quanto custa por mês?",
    r: "A partir de R$ 199/mês, com hospedagem, backup, suporte e pequenos ajustes. Funcionalidade nova entra com orçamento à parte, sempre antes de fazer.",
  },
  {
    p: "Como é o pagamento?",
    r: "Metade pra começar e metade na entrega. Na Adaptação, o valor pode ser dividido junto com as primeiras mensalidades.",
  },
  {
    p: "O sistema fica meu?",
    r: "Você escolhe. No preço cheio o código é seu: se um dia quiser levar pra outro lugar, a gente entrega o código e o banco de dados. Se o código ficar com a Luqsys, o projeto sai pela metade, e os seus dados continuam sendo só seus — o que a gente reaproveita é o programa, nunca a informação da sua empresa.",
  },
  {
    p: "Vocês usam o que fazem?",
    r: "Sim. As nossas lojas, a imobiliária, a Fazenda Fagundes e as Usinas Fagundes rodam nos sistemas Luqsys. Quem fez usa todo dia.",
  },
];

export default function Home() {
  const nSistemas = trilhas.flatMap((t) => t.produtos).length;
  return (
    <main className="radial-bg overflow-x-clip">
      {/* flex-wrap + justify-center: em 390px os dois grupos nao cabem lado a
          lado. Sem isso o "LUQSYS" ficava por cima de "Sistemas" e o "Contato"
          passava da borda, criando rolagem lateral na home inteira. */}
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-5 sm:justify-between sm:py-6">
        <div className="flex items-center gap-3">
          <img src="/luqsys-logo.png" alt="Luqsys" className="h-10 w-10 rounded-lg" />
          <span className="text-sm font-semibold tracking-[0.2em] text-gold">
            LUQSYS
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:gap-6 sm:text-sm">
          <a href="#como-funciona" className="text-neutral-400 transition hover:text-gold">
            Como funciona
          </a>
          <a href="#quanto-custa" className="text-neutral-400 transition hover:text-gold">
            Quanto custa
          </a>
          <a href="#trilhas" className="text-neutral-400 transition hover:text-gold">
            Sistemas prontos
          </a>
          <a
            href={whatsSobMedida}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gold-dim px-4 py-1.5 font-semibold text-gold transition hover:border-gold"
          >
            WhatsApp
          </a>
        </div>
      </nav>

      <section id="sob-medida" className="relative">
        <div className="grade-luz pointer-events-none absolute inset-0 -z-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-14 pt-6 sm:pt-14 lg:grid-cols-[0.95fr_1.1fr] lg:gap-8 lg:pb-24 lg:pt-16">
          <div className="text-center lg:text-left">
            <span className="inline-block rounded-full border border-gold-dim/60 bg-gold-dark/30 px-3 py-1 text-xs font-bold tracking-wider text-gold">
              ✦ SISTEMAS SOB MEDIDA
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              O sistema da sua empresa,{" "}
              <span className="gold-gradient-text">do jeito que ela trabalha</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-neutral-300 sm:mt-6 sm:text-xl lg:mx-0">
              A gente cria o sistema pra você — do zero ou partindo de um dos{" "}
              {nSistemas} que já rodam todo dia em loja, fazenda, imobiliária e
              obra. Preço fechado antes de começar e entrega por etapas.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href={whatsSobMedida}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-bg shadow-gold transition hover:-translate-y-0.5 hover:bg-gold-bright"
              >
                Contar o que eu preciso
              </a>
              <a
                href="#quanto-custa"
                className="rounded-full border border-gold-dim px-7 py-3.5 text-sm font-semibold text-gold transition hover:border-gold"
              >
                Ver quanto custa
              </a>
            </div>

            <p className="mt-6 text-xs text-neutral-500">
              ✦ Conversa e orçamento <span className="text-gold">sem custo</span> ·
              resposta em até 24h
            </p>
          </div>

          {/* Telas reais das demos em camadas: cada uma anda numa velocidade
              ao rolar. Proporção fixa (aspect) pra montagem não depender da
              largura — em 390px é a mesma cena, só menor. */}
          <div className="relative mx-auto aspect-[10/9] w-full max-w-[560px] lg:-mr-8 lg:w-[calc(100%+2rem)] lg:max-w-none">
            <div
              className="pointer-events-none absolute inset-[8%] rounded-full bg-gold/20 blur-[80px]"
              aria-hidden
            />
            <div className="absolute right-0 top-0 w-[80%]">
              <Parallax velocidade={0.06}>
                <JanelaNavegador
                  src="/prints/aluguelpro-2.jpg"
                  alt="AluguelPro: painel do mês com previsto, recebido, atrasos e ocupação"
                  endereco="aluguelpro.luqsys.com.br"
                  className="opacity-80"
                  prioridade
                />
              </Parallax>
            </div>
            <div className="absolute left-0 top-[27%] w-[84%]">
              <Parallax velocidade={-0.03}>
                <JanelaNavegador
                  src="/prints/pdvpro-0.jpg"
                  alt="PDV Pro: painel da loja com venda do dia, contas e estoque baixo"
                  endereco="pdvpro.luqsys.com.br"
                  prioridade
                />
              </Parallax>
            </div>
            <div className="absolute bottom-0 right-[3%] w-[29%]">
              <Parallax velocidade={0.12}>
                <div className="flutuar">
                  <Celular
                    src="/telas/bankpro-celular.jpg"
                    alt="BankPro no celular: saldo, entradas e saídas"
                  />
                </div>
              </Parallax>
            </div>
            <span className="absolute left-[2%] top-[19%] rounded-full border border-white/10 bg-black/70 px-3 py-1 text-[10px] font-semibold text-neutral-200 backdrop-blur sm:text-xs">
              <span className="text-gold">●</span> PDV Pro
            </span>
            <span className="absolute right-[2%] top-[-4%] rounded-full border border-white/10 bg-black/70 px-3 py-1 text-[10px] font-semibold text-neutral-200 backdrop-blur sm:text-xs">
              <span className="text-gold">●</span> AluguelPro
            </span>
            <span className="absolute bottom-[3%] left-[30%] rounded-full border border-white/10 bg-black/70 px-3 py-1 text-[10px] font-semibold text-neutral-200 backdrop-blur sm:text-xs">
              <span className="text-gold">●</span> BankPro no celular
            </span>
          </div>
        </div>
        <p className="relative mx-auto -mt-6 max-w-6xl px-6 pb-4 text-center text-[11px] text-neutral-600 lg:text-right">
          Telas reais das demonstrações, com dados fictícios.
        </p>
      </section>

      <section className="border-y border-neutral-900 bg-bg-soft/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-7 lg:flex-row lg:gap-8">
          <p className="shrink-0 text-[11px] font-bold tracking-[0.25em] text-gold-dim">
            QUEM JÁ USA TODO DIA
          </p>
          <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {quemUsa.map((c) => (
              <li
                key={c.nome}
                className="rounded-full border border-neutral-800 bg-bg-card px-4 py-2 text-sm"
              >
                <span className="font-semibold text-neutral-100">{c.nome}</span>
                <span className="ml-2 text-xs text-gold-dim">{c.sistema}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-neutral-900 px-6 py-16">
        <p className="text-center text-xs font-bold tracking-[0.25em] text-gold-dim">
          NÃO É PROMESSA — JÁ ESTÁ RODANDO
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {provas.map((c, i) => (
            <Revelar key={c.titulo} atraso={i * 90}>
              <div className="group h-full overflow-hidden rounded-2xl border border-neutral-900 bg-bg-card transition hover:-translate-y-1 hover:border-gold-dim">
                <div className="relative aspect-[16/8] overflow-hidden border-b border-neutral-900 bg-neutral-950 sm:aspect-[16/10]">
                  {/* recorte ampliado do canto da tela: inteira, nesse
                      tamanho, vira um borrão */}
                  <img
                    src={c.tela}
                    alt={`Tela do ${c.sistema} (demonstração)`}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={750}
                    className="absolute left-0 top-0 h-auto w-[165%] max-w-none origin-top-left transition duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-gold backdrop-blur">
                    {c.sistema}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{c.icone}</span>
                    <h3 className="font-bold text-gold">{c.titulo}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {c.texto}
                  </p>
                </div>
              </div>
            </Revelar>
          ))}
        </div>
      </section>

      <section
        id="como-funciona"
        className="mx-auto max-w-6xl border-t border-neutral-900 px-6 py-20"
      >
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Como funciona
        </h2>
        <p className="mt-3 text-center text-neutral-400">
          Você não precisa saber nada de tecnologia. Precisa saber como a sua
          empresa funciona — o resto é com a gente.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((s, i) => (
            <Revelar key={s.n} atraso={i * 90}>
            <div className="h-full rounded-2xl border border-neutral-900 bg-bg-card p-6 transition hover:border-gold-dim">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-sm font-black text-bg">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-bold">{s.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {s.texto}
              </p>
            </div>
            </Revelar>
          ))}
        </div>
      </section>

      <section id="por-dentro" className="border-t border-neutral-900 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-bold tracking-[0.25em] text-gold-dim">
            POR DENTRO DOS SISTEMAS
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">
            Tela de verdade, <span className="gold-gradient-text">não maquete</span>
          </h2>
          <p className="mt-3 text-center text-neutral-400">
            Arraste pro lado. Toque numa tela pra ver o sistema.
          </p>
        </div>
        {/* Faixa com rolagem horizontal própria (snap). A página continua sem
            rolagem lateral: quem rola é só esta lista. */}
        <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto vitrine-trilho pb-6 [scrollbar-width:thin]">
          {vitrine.map((v) => (
            <li key={v.slug} className="w-[82%] shrink-0 snap-start sm:w-[420px]">
              <Link href={`/p/${v.slug}`} className="group block">
                <JanelaNavegador
                  src={v.tela}
                  alt={`${v.nome}: ${v.legenda} (demonstração)`}
                  endereco={`${v.slug}.luqsys.com.br`}
                  className="transition duration-300 group-hover:-translate-y-1 group-hover:border-gold-dim"
                />
                <p className="mt-3 text-sm">
                  <span className="font-bold text-gold">{v.nome}</span>
                  <span className="text-neutral-400"> · {v.legenda}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="quanto-custa"
        className="mx-auto max-w-6xl border-t border-neutral-900 px-6 py-20"
      >
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Quanto custa
        </h2>
        <p className="mt-3 text-center text-neutral-400">
          Valor fechado na proposta. Estes são os pontos de partida.
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {precos.map((pl) => (
            <div
              key={pl.nome}
              className={
                pl.destaque
                  ? "flex flex-col rounded-2xl border border-gold-dim bg-gradient-to-br from-gold-dark/30 via-bg-card to-bg-card p-7 shadow-gold"
                  : "flex flex-col rounded-2xl border border-neutral-900 bg-bg-card p-7"
              }
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-gold">{pl.nome}</h3>
                {pl.destaque && (
                  <span className="rounded-full border border-gold-dim/60 bg-gold-dark/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                    mais pedido
                  </span>
                )}
              </div>
              <p className="mt-4">
                <span className="block text-[11px] text-neutral-500">a partir de</span>
                <span className="text-3xl font-black text-white">{pl.preco}</span>
                {pl.precoLuqsys && (
                  <span className="ml-2 text-xs text-neutral-500">código seu</span>
                )}
              </p>
              {pl.precoLuqsys && (
                <p className="mt-1 text-sm text-neutral-300">
                  ou <strong className="text-gold">{pl.precoLuqsys}</strong> com o
                  código na Luqsys
                </p>
              )}
              <p className="mt-1 text-xs text-neutral-500">Prazo: {pl.prazo}</p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">{pl.texto}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-neutral-300">
                {pl.itens.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-gold">✓</span> {i}
                  </li>
                ))}
              </ul>
              <a
                href={`${WHATS}?text=${encodeURIComponent(
                  `Oi Lucas, quero um orçamento (${pl.nome}). Hoje eu preciso de:`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  pl.destaque
                    ? "mt-6 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-bg transition hover:bg-gold-bright"
                    : "mt-6 rounded-full border border-gold-dim px-5 py-3 text-center text-sm font-semibold text-gold transition hover:border-gold"
                }
              >
                Pedir orçamento
              </a>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Depois de pronto: <strong className="text-white">a partir de R$ 199/mês</strong>{" "}
          com hospedagem, backup, suporte e pequenos ajustes.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-neutral-500">
          <span className="text-neutral-300">Código seu:</span> o sistema é
          seu e pode ir pra onde quiser.{" "}
          <span className="text-neutral-300">Código na Luqsys:</span> você usa
          do mesmo jeito, mas a gente pode reaproveitar a base em outros
          projetos — por isso custa a metade.
        </p>

        <div className="mx-auto mt-14 max-w-3xl space-y-3">
          {perguntas.map((q) => (
            <details
              key={q.p}
              className="group rounded-xl border border-neutral-900 bg-bg-card px-5 py-4"
            >
              <summary className="cursor-pointer list-none font-semibold text-neutral-200 marker:hidden">
                <span className="mr-2 text-gold transition group-open:rotate-90 inline-block">›</span>
                {q.p}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{q.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="trilhas"
        className="mx-auto max-w-6xl border-t border-neutral-900 px-6 py-20"
      >
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          Ou comece por um sistema pronto
        </h2>
        <p className="mt-3 text-center text-sm text-neutral-400">
          {nSistemas} sistemas prontos pra usar hoje. Cada um
          tem o seu próprio site, com planos e como funciona.
        </p>

        <div className="mt-12 space-y-10">
          {trilhas.map((trilha) => (
            <div key={trilha.id}>
              <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                  {trilha.emoji} {trilha.titulo}
                </h3>
                <span className="text-xs text-neutral-500">{trilha.subtitulo}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {trilha.produtos.map((p) => {
                  const href = siteDoSistema(p);
                  const fora = href.startsWith("http");
                  const preco = p.gratis
                    ? "grátis"
                    : `${p.aPartirDe ? "desde " : ""}${p.preco}${
                        p.preco.includes("/") ? "" : "/mês"
                      }`;
                  const inner = (
                    <>
                      {/* miniatura: no celular fica à esquerda (card baixo),
                          do sm pra cima vira faixa no topo */}
                      <span className="relative block h-[84px] w-[104px] shrink-0 overflow-hidden rounded-lg bg-neutral-950 sm:aspect-[16/8] sm:h-auto sm:w-full sm:rounded-none sm:rounded-t-xl">
                        {COM_TELA.has(p.slug) ? (
                          <img
                            src={`/telas/mini/${p.slug}.jpg`}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width={480}
                            height={300}
                            className="absolute left-0 top-0 h-auto w-[150%] max-w-none origin-top-left opacity-85 transition duration-700 group-hover:scale-[1.06] group-hover:opacity-100"
                          />
                        ) : (
                          <span className="acc-radial flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-900 to-black text-4xl transition duration-500 group-hover:scale-[1.06]">
                            {p.icone}
                          </span>
                        )}
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        {/* no celular o ícone do app vai no canto da miniatura */}
                        {COM_ICONE.has(p.slug) && COM_TELA.has(p.slug) && (
                          <img
                            src={`/apps/${p.slug}-icon.png`}
                            alt=""
                            loading="lazy"
                            width={28}
                            height={28}
                            className="absolute bottom-1.5 left-1.5 h-7 w-7 rounded-lg border border-white/10 shadow sm:hidden"
                          />
                        )}
                        {p.badge && (
                          <span className="absolute right-2 top-2 hidden rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-neutral-200 backdrop-blur sm:block">
                            {p.badge}
                          </span>
                        )}
                      </span>
                      <span className="flex min-w-0 flex-1 items-start gap-3 sm:p-4 sm:pt-0">
                        {COM_ICONE.has(p.slug) ? (
                          <img
                            src={`/apps/${p.slug}-icon.png`}
                            alt=""
                            loading="lazy"
                            width={44}
                            height={44}
                            className="relative z-10 hidden h-11 w-11 shrink-0 rounded-xl border border-white/10 shadow-lg sm:-mt-6 sm:block"
                          />
                        ) : (
                          <span className="relative z-10 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-neutral-900 text-xl shadow-lg sm:-mt-6 sm:flex">
                            {p.icone}
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-bold text-gold">{p.nome}</span>
                            <span className="shrink-0 text-xs text-neutral-500">{preco}</span>
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-neutral-400 line-clamp-2">
                            {p.tagline}
                          </span>
                          <span className="mt-2 hidden text-xs font-semibold text-neutral-500 transition group-hover:text-gold sm:block">
                            Ver o sistema →
                          </span>
                        </span>
                      </span>
                    </>
                  );
                  const cls = `tema-produto tema-${p.slug} group flex items-center gap-3 overflow-hidden rounded-xl border border-neutral-900 bg-bg-card p-3 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--acc-fraco)] hover:shadow-[0_18px_50px_-20px_var(--acc)] sm:flex-col sm:items-stretch sm:gap-0 sm:p-0`;
                  return fora ? (
                    <a
                      key={p.slug}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link key={p.slug} href={href} className={cls}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <details className="mt-14 rounded-2xl border border-neutral-900 bg-bg-card p-6">
          <summary className="cursor-pointer list-none text-center font-semibold text-gold marker:hidden">
            Vai usar mais de um? Monte seu pacote com até 50% off →
          </summary>
          <div className="mt-8">
            <MontadorCombo />
          </div>
        </details>
      </section>

      <section className="mx-auto max-w-3xl border-t border-neutral-900 px-6 py-20 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Conta pra gente o que <span className="gold-gradient-text">trava</span> a sua empresa
        </h2>
        <p className="mt-4 text-neutral-400">
          Planilha que ninguém atualiza, papel que se perde, conta feita na mão.
          Em uma conversa a gente diz se dá pra resolver, em quanto tempo e por
          quanto.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={whatsSobMedida}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-bg transition hover:bg-gold-bright"
          >
            Falar no WhatsApp
          </a>
          <a
            href="mailto:contato@luqsys.com.br?subject=Quero%20um%20sistema%20sob%20medida&body=Oi%20Lucas%2C%20preciso%20de%20um%20sistema%20pra%3A%20"
            className="rounded-full border border-gold-dim px-7 py-3 text-sm font-semibold text-gold transition hover:border-gold"
          >
            Enviar e-mail
          </a>
        </div>
      </section>

      <ContactInfo />

      <footer className="border-t border-neutral-900 px-6 py-10 text-center text-sm text-neutral-500">
        <p>
          Já é cliente?{" "}
          <Link href="/instalar" className="text-gold transition hover:underline">
            instale os apps no celular
          </Link>
        </p>
        <p className="mt-4">© {new Date().getFullYear()} Luqsys. Todos os direitos reservados.</p>
        <p className="mt-1">luqsys.com.br</p>
      </footer>
    </main>
  );
}
