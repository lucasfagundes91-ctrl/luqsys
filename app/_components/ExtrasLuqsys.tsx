"use client";

/* Extras dos sistemas de atendimento ao público (ComandaPro, PDV Pro) — 22/12/2026.
   Regra do Lucas: o que não tem custo pra Luqsys vem incluso; o que tem custo
   (WhatsApp, Twilio/Meta, IA) é cobrado à parte, pelo uso, junto da mensalidade.
   A mesma tabela está no PDF "Extras Luqsys" (scratchpad extras_pdf.py). */

import { useState } from "react";

type Sistema = "comandapro" | "pdvpro";

const INCLUSOS: Record<Sistema, { t: string; d: string; quando?: string }[]> = {
  comandapro: [
    { t: "Bar e noite", d: "Cartão de entrada com QR, Pix pelo QR do cartão, consumação e relatório da noite." },
    { t: "Ficha técnica", d: "Custo e margem de cada prato e drink, modo de preparo e baixa de ingredientes." },
    { t: "Fidelidade", d: "Pontos ou cashback pelo CPF ou telefone do cliente.", quando: "janeiro" },
    { t: "Cardápio digital", d: "Cardápio no celular do cliente pelo QR da mesa." },
  ],
  pdvpro: [
    { t: "Clube de pontos e cartão fidelidade", d: "Pelo CPF ou telefone, sem cartão de papel; brinde escolhido numa prateleira." },
    { t: "Relatórios e plano de compra", d: "Mais vendidos e sugestão do que recomprar." },
    { t: "Etiquetas de preço", d: "Etiqueta de gôndola e de produto direto do cadastro." },
  ],
};

const PAGOS = [
  { id: "zap", t: "WhatsApp da casa", d: "O número da sua casa ligado ao sistema: comprovante, pedido pronto, lembrete de reserva, cobrança e \"sentimos sua falta\".", preco: "R$ 149/mês", fixo: 149 },
  { id: "camp", t: "Campanhas no WhatsApp oficial", d: "Promoção, evento ou aniversariante pra sua lista de clientes, pelo WhatsApp oficial (não bloqueia o número).", preco: "R$ 0,50 por mensagem", porMsg: 0.5 },
  { id: "ia", t: "Atendente com IA no WhatsApp", d: "Responde cardápio, horário, preço, reserva e pedido. Quando não sabe, chama uma pessoa.", preco: "R$ 99/mês com 500 conversas · R$ 0,15 a conversa extra", fixo: 99 },
  { id: "insta", t: "Instagram e Facebook com IA", d: "Arte e legenda feitas pela IA a partir do cardápio ou da promoção, e posts agendados da semana.", preco: "R$ 149/mês", fixo: 149 },
];

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function ExtrasLuqsys({ sistema, base }: { sistema: Sistema; base: number }) {
  const [on, setOn] = useState<Record<string, boolean>>({ zap: true });
  const [msgs, setMsgs] = useState(1000);
  const [conv, setConv] = useState(500);
  const ia = on.ia ? 99 + Math.max(0, conv - 500) * 0.15 : 0;
  const total =
    base + (on.zap ? 149 : 0) + (on.camp ? msgs * 0.5 : 0) + ia + (on.insta ? 149 : 0);

  return (
    <section id="extras" className="mx-auto max-w-5xl px-6 py-14">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">Extras</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-400">
        O que não custa nada pra gente vem incluso no plano. O que tem custo de
        terceiros (WhatsApp, Meta, IA) é opcional e cobrado pelo uso, junto da mensalidade.
      </p>

      <h3 className="mt-10 text-lg font-bold text-white">Incluso no plano, sem custo a mais</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {INCLUSOS[sistema].map((x) => (
          <div key={x.t} className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="font-semibold text-white">
              ✓ {x.t}
              {x.quando && (
                <span className="ml-2 rounded-full bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-300">
                  chega em {x.quando}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-neutral-400">{x.d}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-10 text-lg font-bold text-white">Extras pagos (você liga só o que quiser)</h3>
      <div className="mt-4 grid gap-3">
        {PAGOS.map((x) => (
          <label
            key={x.id}
            className={`flex cursor-pointer gap-4 rounded-2xl border p-4 transition ${
              on[x.id] ? "border-amber-400/70 bg-amber-400/5" : "border-neutral-800 bg-neutral-900/60"
            }`}
          >
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 flex-none accent-amber-400"
              checked={!!on[x.id]}
              onChange={(e) => setOn({ ...on, [x.id]: e.target.checked })}
            />
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-semibold text-white">{x.t}</span>
                <span className="text-sm font-semibold text-amber-300">{x.preco}</span>
              </span>
              <span className="mt-1 block text-sm text-neutral-400">{x.d}</span>
              {x.id === "camp" && on.camp && (
                <span className="mt-3 block text-sm text-neutral-300">
                  Mensagens por mês: <b>{msgs.toLocaleString("pt-BR")}</b>
                  <input type="range" min={100} max={10000} step={100} value={msgs}
                    onChange={(e) => setMsgs(+e.target.value)} className="mt-1 block w-full accent-amber-400" />
                </span>
              )}
              {x.id === "ia" && on.ia && (
                <span className="mt-3 block text-sm text-neutral-300">
                  Conversas por mês: <b>{conv.toLocaleString("pt-BR")}</b>
                  <input type="range" min={100} max={5000} step={100} value={conv}
                    onChange={(e) => setConv(+e.target.value)} className="mt-1 block w-full accent-amber-400" />
                </span>
              )}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-amber-400/40 bg-neutral-900 p-5 text-center">
        <div className="text-sm text-neutral-400">Estimativa por mês, com o plano de {brl(base)}</div>
        <div className="mt-1 text-4xl font-black text-white">{brl(total)}</div>
        <p className="mx-auto mt-2 max-w-xl text-xs text-neutral-500">
          É uma estimativa: a cobrança segue o uso real do mês e você define um teto pra não ter susto.
          Taxas de Pix e cartão são do seu banco ou maquininha, e o certificado digital da nota fiscal
          (≈ R$ 150 por ano) é comprado por você.
        </p>
      </div>

      <h3 className="mt-10 text-lg font-bold text-white">Serviços sob orçamento</h3>
      <ul className="mt-3 grid gap-2 text-sm text-neutral-400 sm:grid-cols-2">
        <li>• Implantação remota e cadastro inicial: <b className="text-neutral-200">grátis</b></li>
        <li>• Implantação presencial e treinamento da equipe: <b className="text-neutral-200">a partir de R$ 290</b></li>
        <li>• Equipamentos (impressora térmica, leitor, gaveta, maquininha): <b className="text-neutral-200">orçamento</b></li>
        <li>• Ajustes sob medida pro seu negócio: <b className="text-neutral-200">a partir de R$ 1.500</b></li>
      </ul>
    </section>
  );
}
