import type { Metadata } from "next";
import { ProductLayout } from "../_components/ProductLayout";

export const metadata: Metadata = {
  title: "ChopePro — Sistema para distribuidora de chope",
  description:
    "Sistema pra distribuidora e cervejaria que vende chope em barril: pedido do vendedor no celular, estoque de barris com reserva, barris vazios por cliente, chopeiras e CO2 em comodato, entrega, cobrança com Pix no WhatsApp, rota e comissão.",
  openGraph: {
    title: "ChopePro — Sistema para distribuidora de chope",
    description:
      "Pedido do vendedor no celular, barris cheios e vazios, chopeiras em comodato, entrega e cobrança no WhatsApp.",
    url: "https://www.luqsys.com.br/chopepro",
  },
};

const ASSINAR = "https://www.asaas.com/c/0c5l0ye2quev7f07";

export default function ChopeProPage() {
  return (
    <ProductLayout
      tema="chopepro"
      icone="🍺"
      nome="ChopePro"
      tagline="A distribuidora de chope inteira no celular — do pedido ao barril vazio de volta"
      descricao={
        <>
          Pra quem vende chope em barril pra{" "}
          <strong className="text-white">bares e restaurantes</strong> e pro{" "}
          <strong className="text-white">consumidor final</strong>: o vendedor
          faz o pedido no celular, o estoque reserva o barril, a entrega dá
          baixa e recebe na hora, e o sistema sabe quantos barris e chopeiras
          estão em cada cliente.
        </>
      }
      ctaPrimaria={{ label: "Testar 3 dias grátis", href: "https://chopepro.luqsys.com.br/cadastro?trial=1" }}
      ctaSecundaria={{ label: "Ver a demonstração", href: "https://chopepro.luqsys.com.br/demo" }}
      rodapeHero="✦ 3 dias grátis, sem cartão · demonstração com um clique, até na visão do vendedor"
      passos={[
        {
          n: "1",
          titulo: "O vendedor tira o pedido",
          texto:
            "No celular, na frente do cliente: escolhe os barris, a tabela de preço já vem certa e o pedido vai pronto pro WhatsApp do cliente.",
        },
        {
          n: "2",
          titulo: "O estoque segura o barril",
          texto:
            "Pedido em aberto reserva o barril cheio. Ninguém vende o que já está prometido pra festa de sábado.",
        },
        {
          n: "3",
          titulo: "Entrega, recebe e recolhe",
          texto:
            "Na entrega dá baixa no estoque, recebe na hora e anota os vazios recolhidos. O que ficou pendente vai pro contas a receber.",
        },
      ]}
      problema={{
        titulo: "Barril emprestado, chopeira na festa e pedido anotado no WhatsApp de cada vendedor.",
        texto: (
          <>
            <p>
              Ninguém sabe ao certo quantos barris vazios estão em cada bar,
              qual chopeira voltou da festa, quem está devendo e quanto cada
              vendedor vendeu no mês. O estoque bate só no papel.
            </p>
            <p>
              No ChopePro o pedido nasce no celular do vendedor e segue até o
              barril voltar: estoque, entrega, cobrança e comodato no mesmo
              lugar.
            </p>
          </>
        ),
      }}
      blocos={[
        {
          icone: "📱",
          titulo: "Vendas e vendedores externos",
          texto:
            "O vendedor na rua com o preço certo e o dono vendo tudo, sem desconto fora do combinado.",
          itens: [
            "Pedido no celular, enviado pronto no WhatsApp do cliente",
            "Tabela de consumidor e de empresa, com limite de desconto",
            "Venda de balcão",
            "Visitas com localização e meta mensal com comissão",
          ],
        },
        {
          icone: "🛢️",
          titulo: "Barris, chopeiras e CO2",
          texto:
            "O patrimônio que fica na rua é o que mais some. Aqui cada peça tem endereço.",
          itens: [
            "Estoque de barris cheios com reserva automática",
            "Barris vazios em cada cliente",
            "Chopeira e cilindro de CO2 em comodato ou aluguel pra festa",
            "Data de devolução e caução",
          ],
        },
        {
          icone: "🚚",
          titulo: "Entrega e dinheiro",
          texto:
            "Do caminhão ao Pix: a rota do dia pronta e a cobrança saindo sozinha.",
          itens: [
            "Rota de entrega do dia no Google Maps",
            "Baixa no estoque e recebimento na hora da entrega",
            "Contas a receber com cobrança no WhatsApp e Pix copia e cola",
            "Lembrete de recompra pro cliente que parou de pedir",
          ],
        },
      ]}
      prints={[
        { arquivo: "/prints/chopepro-0.jpg", legenda: "Início do dono: vendas do mês, metas, chopeiras a recolher e recompra" },
        { arquivo: "/prints/chopepro-1.jpg", legenda: "Pedido com Pix copia e cola e QR com o valor certo" },
        { arquivo: "/prints/chopepro-2.jpg", legenda: "A receber com cobrança no WhatsApp" },
        { arquivo: "/prints/chopepro-3.jpg", legenda: "Relatório: comissão por vendedor, litros e consumidor × empresa" },
      ]}
      praQuem={[
        { icone: "🍺", titulo: "Distribuidora de chope", texto: "Vende barril pra bar, restaurante e festa, com vendedor na rua." },
        { icone: "🏭", titulo: "Cervejaria artesanal", texto: "Que entrega o próprio chope e empresta chopeira e cilindro." },
        { icone: "🎉", titulo: "Chope pra festas", texto: "Aluguel de chopeira com data de devolução, caução e balcão." },
      ]}
      naoServe={[
        "Você precisa emitir nota fiscal pelo sistema — o ChopePro é a gestão de vendas, a nota segue com seu contador ou sistema fiscal",
        "Bar ou restaurante que serve o chope na mesa — pra isso é o ComandaPro",
      ]}
      faq={[
        {
          p: "O vendedor precisa de computador?",
          r: "Não. Ele usa no celular, pelo navegador, e pode instalar como aplicativo na tela de início. O pedido sai pronto pro WhatsApp do cliente.",
        },
        {
          p: "O vendedor vê o que os outros vendem?",
          r: "Não. Cada vendedor vê só os clientes e os pedidos dele. O dono vê tudo: vendas, metas, comissão e o que está pra receber.",
        },
        {
          p: "Dá pra ter preço diferente pra bar e pra festa?",
          r: "Sim. Tem a tabela de empresa e a de consumidor final, e você define até quanto de desconto o vendedor pode dar.",
        },
        {
          p: "Como fica o controle de barril vazio?",
          r: "Cada entrega soma os barris cheios deixados no cliente e desconta os vazios recolhidos. Na ficha do cliente aparece quantos barris, chopeiras e cilindros estão com ele.",
        },
        {
          p: "Tem teste grátis?",
          r: "Tem: 3 dias grátis, sem cartão. Crie a conta, cadastre seus chopes e vendedores e tire pedidos de verdade. Se quiser só olhar antes, a demonstração abre com um clique, na visão do dono ou do vendedor. E se preferir, a gente ajuda a cadastrar seus produtos e clientes pelo WhatsApp.",
        },
      ]}
      features={[
        "Pedido no celular enviado no WhatsApp do cliente",
        "Tabelas de consumidor e de empresa",
        "Limite de desconto pro vendedor",
        "Venda de balcão",
        "Estoque de barris com reserva por pedido",
        "Barris vazios por cliente",
        "Chopeira e CO2 em comodato e aluguel, com caução",
        "Entrega com baixa e recebimento na hora",
        "Contas a receber com Pix copia e cola",
        "Rota de entrega no Google Maps",
        "Lembrete de recompra",
        "Visitas com localização, meta e comissão",
        "Relatório de vendas, litros por produto e recebimentos",
      ]}
      planos={[
        {
          nome: "ChopePro",
          publico: "Distribuidora com vendedores externos",
          precoLabel: "R$ 199",
          features: [
            "Até 3 vendedores (+ R$ 49 por vendedor extra)",
            "Usuários do escritório e entrega ilimitados",
            "3 dias grátis, sem cartão",
            "Ajuda pra cadastrar seus produtos e clientes",
            "Todas as funções da página",
            "Suporte por WhatsApp",
          ],
          ctaLabel: "Assinar",
          ctaHref: ASSINAR,
          destaque: true,
        },
      ]}
      ctaFinalTitulo="Quantos barris seus estão na rua agora?"
      ctaFinalTexto="Se a resposta está num caderno ou na cabeça do vendedor, o ChopePro resolve."
      appUrl="https://chopepro.luqsys.com.br"
      assinarUrl={ASSINAR}
    />
  );
}
