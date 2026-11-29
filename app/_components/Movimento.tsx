"use client";

// Movimento leve da home: parallax ao rolar e "aparecer" ao entrar na tela.
// Sem biblioteca — um listener de scroll com requestAnimationFrame e um
// IntersectionObserver. Quem pede menos movimento no sistema
// (prefers-reduced-motion) vê tudo parado e visível.

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

function semMovimento() {
  return (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type ParallaxProps = {
  // fração do deslocamento do scroll: 0.1 = anda 10% do que a página andou.
  // Negativo sobe enquanto a página desce.
  velocidade?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Parallax({ velocidade = 0.1, className, style, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || semMovimento()) return;
    let quadro = 0;
    const aplicar = () => {
      quadro = 0;
      const r = el.parentElement?.getBoundingClientRect();
      if (!r) return;
      // distância do centro do bloco até o centro da tela
      const delta = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-delta * velocidade).toFixed(1)}px, 0)`;
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(aplicar);
    };
    aplicar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [velocidade]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform", ...style }}>
      {children}
    </div>
  );
}

type RevelarProps = {
  atraso?: number; // ms
  className?: string;
  children: ReactNode;
};

// O HTML do servidor já sai visível (sem JS, nada some). Só esconde, pra
// animar a entrada, o que ainda está abaixo da dobra quando a página carrega.
export function Revelar({ atraso = 0, className = "", children }: RevelarProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || semMovimento() || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.revelar = "esperando";
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            el.style.transitionDelay = `${atraso}ms`;
            el.dataset.revelar = "visivel";
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [atraso]);

  return (
    <div ref={ref} className={`revelar ${className}`}>
      {children}
    </div>
  );
}
