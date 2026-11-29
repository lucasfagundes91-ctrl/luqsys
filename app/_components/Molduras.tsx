// Molduras de navegador e de celular pras telas reais dos sistemas.
// As imagens vêm das demos (dados fictícios) — nunca de cliente real.

type JanelaProps = {
  src: string;
  alt: string;
  endereco: string;
  className?: string;
  prioridade?: boolean;
};

export function JanelaNavegador({ src, alt, endereco, className = "", prioridade }: JanelaProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#1b1b1b] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-black/40 px-3 py-0.5 text-[10px] text-neutral-400">
          {endereco}
        </span>
      </div>
      <img
        src={src}
        alt={alt}
        width={1200}
        height={750}
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}

type CelularProps = {
  src: string;
  alt: string;
  className?: string;
};

export function Celular({ src, alt, className = "" }: CelularProps) {
  return (
    <div
      className={`rounded-[2rem] border border-white/15 bg-[#0c0c0c] p-1.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.6rem]">
        <span className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        <img
          src={src}
          alt={alt}
          width={520}
          height={1067}
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
