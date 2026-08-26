import { motion } from "framer-motion";
import {
  Heart, UserPlus, Megaphone, HeartHandshake, Compass, Workflow, BadgeCheck, Rocket,
  User, School, Home, MapPin, Building2, Lightbulb, Database, TrendingUp, Globe2, ArrowDown,
} from "lucide-react";
import { Slide, R, EASE, Eyebrow, cx } from "./ui";

/* ================================================================== */
/* 13 — O QUE A ESCOLA GANHA                                          */
/* ================================================================== */
export function S13Benefits() {
  const gains = [
    { icon: Heart, t: "Famílias", d: "Maior percepção de cuidado e profissionalismo.", tint: "text-health-300", ring: "border-health-400/30 bg-health-500/10" },
    { icon: UserPlus, t: "Matrículas", d: "Um novo diferencial institucional para apresentar às famílias.", tint: "text-tech-300", ring: "border-tech-400/30 bg-tech-500/10" },
    { icon: Megaphone, t: "Marca", d: "Comunicar acreditação, evolução e boas práticas.", tint: "text-gold-300", ring: "border-gold-400/30 bg-gold-400/10" },
    { icon: HeartHandshake, t: "Colaboradores", d: "Mais cuidado, escuta e prevenção.", tint: "text-health-300", ring: "border-health-400/30 bg-health-500/10" },
    { icon: Compass, t: "Direção", d: "Mais organização e informação para decidir.", tint: "text-tech-300", ring: "border-tech-400/30 bg-tech-500/10" },
    { icon: Workflow, t: "Processos", d: "Menos ações isoladas e mais continuidade.", tint: "text-gold-300", ring: "border-gold-400/30 bg-gold-400/10" },
    { icon: BadgeCheck, t: "Evidências", d: "Mais capacidade de demonstrar o que foi realizado.", tint: "text-health-300", ring: "border-health-400/30 bg-health-500/10" },
    { icon: Rocket, t: "Futuro", d: "Preparada para tecnologia, dados e cidades inteligentes.", tint: "text-tech-300", ring: "border-tech-400/30 bg-tech-500/10" },
  ];
  return (
    <Slide idx={12} section="O que a escola ganha" tone="dark" pad="px-[84px] pb-[76px] pt-[122px]" className="flex flex-col">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow className="mb-3">Valor percebido</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[50px] font-bold tracking-[-0.015em]">
              Quando a escola cuida melhor, <span className="bg-gradient-to-r from-health-300 to-tech-300 bg-clip-text text-transparent">todo mundo percebe.</span>
            </h2>
          </R>
        </div>
      </div>

      <div className="mt-9 grid grid-cols-4 gap-4">
        {gains.map((g, i) => (
          <R key={g.t} d={0.2 + i * 0.06}>
            <div className="group h-[190px] rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.07]">
              <div className={cx("grid h-11 w-11 place-items-center rounded-xl border", g.ring)}>
                <g.icon className={cx("h-5 w-5", g.tint)} strokeWidth={1.9} />
              </div>
              <h3 className="mt-4 font-display text-[20px] font-bold uppercase tracking-[0.03em]">{g.t}</h3>
              <p className="mt-1.5 text-[13.5px] leading-snug text-white/50">{g.d}</p>
            </div>
          </R>
        ))}
      </div>

      <R d={0.75}>
        <div className="mt-auto pt-8 text-center">
          <p className="font-display text-[34px] font-semibold leading-snug">
            <span className="text-white/40">O Escola 360° não é apenas um investimento em processos.</span>
            <br />
            É um investimento em <span className="text-health-300">pessoas</span>, <span className="text-gold-300">reputação</span> e <span className="text-tech-300">futuro.</span>
          </p>
        </div>
      </R>
    </Slide>
  );
}

/* ================================================================== */
/* 14 — DA ESCOLA PARA A CIDADE INTELIGENTE                           */
/* ================================================================== */
export function S14SmartCity() {
  const chain = [
    { icon: User, t: "Colaborador" },
    { icon: School, t: "Escola", hot: true },
    { icon: Heart, t: "Família" },
    { icon: Home, t: "Bairro" },
    { icon: MapPin, t: "Território" },
    { icon: Building2, t: "Cidade" },
  ];
  const vision = ["Escola 360°", "Rede 360°", "Observatório 360°", "Município 360°", "Cidade inteligente"];
  return (
    <Slide
      idx={13}
      section="Visão de futuro"
      tone="dark"
      art={
        <div className="absolute inset-0">
          <img src="/img/city.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-950/72 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,14,28,0.88)_0%,rgba(5,14,28,0.45)_45%,rgba(5,14,28,0.92)_100%)]" />
          <div className="absolute inset-0 bg-tech-500/[0.08] mix-blend-overlay" />
        </div>
      }
      pad="px-[84px] pb-[76px] pt-[122px]"
      className="flex flex-col"
    >
      <div className="flex items-start justify-between">
        <div>
          <R d={0}><Eyebrow className="mb-3">Além do portão</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[54px] font-bold tracking-[-0.015em]">
              A escola não termina <span className="bg-gradient-to-r from-tech-300 to-health-300 bg-clip-text text-transparent">no portão.</span>
            </h2>
          </R>
        </div>
        <R d={0.2}>
          <p className="max-w-[420px] rounded-2xl border border-white/10 bg-navy-900/60 px-5 py-4 text-[14.5px] leading-relaxed text-white/65 backdrop-blur-md">
            Uma escola inteligente não é apenas aquela que possui tecnologia. É aquela que usa a informação para
            <strong className="text-white"> prevenir, identificar tendências, cuidar melhor, comunicar, planejar e decidir melhor.</strong>
          </p>
        </R>
      </div>

      {/* ripple chain */}
      <div className="mt-10 flex items-center justify-between px-2">
        {chain.map((c, i) => (
          <div key={c.t} className="flex flex-1 items-center last:flex-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35 + i * 0.1, duration: 0.55, ease: EASE }}
              className="flex flex-col items-center gap-2.5"
            >
              <div
                className={cx(
                  "grid place-items-center rounded-full border backdrop-blur-md",
                  c.hot
                    ? "h-[86px] w-[86px] border-health-400/60 bg-health-500/15 shadow-[0_0_50px_rgba(44,199,149,0.35)]"
                    : "h-[68px] w-[68px] border-white/15 bg-navy-900/60"
                )}
              >
                <c.icon className={cx(c.hot ? "h-8 w-8 text-health-300" : "h-6 w-6")} strokeWidth={1.8} style={c.hot ? undefined : { color: "#8ec9ff" }} />
              </div>
              <span className={cx("font-mono uppercase tracking-[0.22em]", c.hot ? "text-[11px] text-health-300" : "text-[10px] text-white/55")}>
                {c.t}
              </span>
            </motion.div>
            {i < chain.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4, ease: EASE }}
                className="mx-3 mb-7 h-px flex-1 origin-left bg-gradient-to-r from-tech-400/50 to-white/20"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-10 pb-2">
        <div className="max-w-[980px]">
          <R d={0.7}>
            <p className="font-display text-[58px] font-extrabold leading-[1.08] tracking-[-0.015em]">
              Escolas inteligentes ajudam a construir
              <span className="block bg-gradient-to-r from-tech-300 via-health-300 to-gold-300 bg-clip-text text-transparent">
                cidades inteligentes.
              </span>
            </p>
          </R>
        </div>
        {/* future vision stack */}
        <R d={0.85} className="shrink-0">
          <div className="rounded-[22px] border border-white/10 bg-navy-900/70 p-5 backdrop-blur-md">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">A visão em expansão</div>
            <div className="space-y-1.5">
              {vision.map((v, i) => (
                <div key={v} className="flex flex-col items-center">
                  <div
                    className={cx(
                      "w-[240px] rounded-xl border px-4 py-2 text-center font-display text-[13.5px] font-bold uppercase tracking-[0.1em]",
                      i === 0
                        ? "border-health-400/50 bg-health-500/15 text-health-300"
                        : i === vision.length - 1
                          ? "border-gold-400/50 bg-gold-400/10 text-gold-300"
                          : "border-white/12 bg-white/[0.05] text-white/75"
                    )}
                  >
                    {v}
                  </div>
                  {i < vision.length - 1 && <ArrowDown className="my-1 h-3 w-3 text-white/30" />}
                </div>
              ))}
            </div>
          </div>
        </R>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 15 — ECOSSISTEMA CERTTIFICA                                        */
/* ================================================================== */
export function S15Ecosystem() {
  const pipe = [
    { icon: Lightbulb, t: "Conhecimento" },
    { icon: Workflow, t: "Processos" },
    { icon: Database, t: "Dados" },
    { icon: Compass, t: "Decisões" },
    { icon: TrendingUp, t: "Evolução" },
  ];
  const lines = [
    { t: "Começamos pela escola.", c: "text-tech-300" },
    { t: "Pensamos no território.", c: "text-health-300" },
    { t: "Construímos soluções preparadas para crescer.", c: "text-gold-300" },
  ];
  return (
    <Slide idx={14} section="O ecossistema" tone="dark" pad="px-[84px] pb-[70px] pt-[126px]" className="flex flex-col items-center text-center">
      <R d={0}><Eyebrow className="mb-6">O Escola 360° faz parte de algo maior</Eyebrow></R>
      <R d={0.1}>
        <h2 className="font-display text-[104px] font-extrabold leading-none tracking-[0.02em]">
          Certtifica<span className="text-health-400">.</span>
        </h2>
      </R>
      <R d={0.18}>
        <div className="mt-4 flex items-center justify-center gap-4 font-mono text-[13px] uppercase tracking-[0.4em] text-white/50">
          {["Saúde", "Segurança", "Inovação", "Tecnologia"].map((w, i) => (
            <span key={w} className="flex items-center gap-4">
              {w}
              {i < 3 && <span className="h-1 w-1 rounded-full bg-tech-400/60" />}
            </span>
          ))}
        </div>
      </R>
      <R d={0.26}>
        <p className="mt-7 max-w-[880px] text-[18.5px] leading-relaxed text-white/55">
          Soluções humanas, tecnológicas e escaláveis, capazes de transformar:
        </p>
      </R>

      {/* ascending pipeline */}
      <div className="mt-10 flex items-start gap-0">
        {pipe.map((p, i) => (
          <div key={p.t} className="flex items-start">
            <R d={0.35 + i * 0.1} y={20}>
              <div
                className={cx(
                  "flex w-[218px] flex-col items-center gap-2.5 rounded-2xl border px-5 py-5 backdrop-blur-sm",
                  i === pipe.length - 1
                    ? "border-health-400/50 bg-health-500/15"
                    : "border-white/12 bg-white/[0.05]"
                )}
                style={{ transform: `translateY(${(pipe.length - 1 - i) * 14}px)` }}
              >
                <p.icon className={cx("h-6 w-6", i === pipe.length - 1 ? "text-health-300" : "text-tech-300")} strokeWidth={1.9} />
                <span className="font-display text-[18px] font-bold uppercase tracking-[0.06em]">{p.t}</span>
              </div>
            </R>
            {i < pipe.length - 1 && (
              <R d={0.4 + i * 0.1} y={0}>
                <svg width="30" height="14" viewBox="0 0 30 14" className="mx-2 mt-[-30px] text-health-400/60" style={{ transform: `translateY(${(pipe.length - 1 - i) * 14 - 10}px)` }}>
                  <path d="M0 7 H22 M16 1 L23 7 L16 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                </svg>
              </R>
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto flex w-full items-center justify-between gap-6 pt-10">
        {lines.map((l) => (
          <R key={l.t} d={0.7}>
            <span className={cx("font-display text-[27px] font-bold leading-tight", l.c)}>{l.t}</span>
          </R>
        ))}
      </div>
      <R d={0.85}>
        <p className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4 text-[12.5px] text-white/35">
          <Globe2 className="h-4 w-4 text-tech-300/60" />
          Visão futura: soluções aplicáveis a instituições e territórios no Brasil e, posteriormente, além de suas fronteiras.
        </p>
      </R>
    </Slide>
  );
}
