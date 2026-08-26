import { motion } from "framer-motion";
import { Ear, Handshake, Activity, Sparkles, HeartHandshake, ClipboardList, Gauge, TrendingUp } from "lucide-react";
import { Slide, R, EASE, Eyebrow, IconBubble, cx } from "./ui";

/* ================================================================== */
/* 01 — CAPA                                                          */
/* ================================================================== */
export function S01Cover() {
  const pillars = ["Saúde", "Segurança", "Bem-estar", "Tecnologia", "Gestão Escolar"];
  return (
    <Slide
      idx={0}
      section="Abertura"
      tone="dark"
      art={
        <div className="absolute inset-y-0 right-0 w-[46%]">
          <img src="/img/cover.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-950/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,#050e1c_2%,rgba(5,14,28,0.55)_34%,rgba(5,14,28,0.08)_78%,rgba(5,14,28,0)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,14,28,0.75)_0%,transparent_30%)]" />
          <div className="absolute inset-0 bg-tech-500/10 mix-blend-overlay" />
          {/* floating annotation chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
            className="anim-drift-a absolute right-[52px] top-[150px]"
          >
            <div className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-navy-900/60 px-4 py-3 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-health-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">Sistema contínuo de cuidado</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
            className="anim-drift-b absolute bottom-[120px] right-[300px]"
          >
            <div className="flex items-center gap-2.5 rounded-2xl border border-gold-400/30 bg-navy-900/60 px-4 py-3 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">Escolas → cidades inteligentes</span>
            </div>
          </motion.div>
        </div>
      }
      pad="flex flex-col justify-center px-[84px]"
    >
      <div className="max-w-[820px]">
        <R d={0}>
          <Eyebrow className="mb-5">Certtifica apresenta</Eyebrow>
        </R>
        <R d={0.1}>
          <h1 className="font-display text-[118px] font-extrabold leading-[0.95] tracking-[-0.02em]">
            Escola
            <span className="bg-gradient-to-r from-tech-300 via-tech-400 to-health-400 bg-clip-text text-transparent"> 360°</span>
          </h1>
        </R>
        <R d={0.22}>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            {pillars.map((p, i) => (
              <span key={p} className="flex items-center gap-4">
                <span className="font-mono text-[13px] uppercase tracking-[0.3em] text-white/55">{p}</span>
                {i < pillars.length - 1 && <span className="h-1 w-1 rounded-full bg-tech-400/60" />}
              </span>
            ))}
          </div>
        </R>
        <R d={0.3}>
          <div className="my-8 h-px w-[520px] bg-gradient-to-r from-gold-400/70 via-tech-400/40 to-transparent" />
        </R>
        <div className="font-display text-[52px] font-semibold leading-[1.12] tracking-[-0.01em]">
          <R d={0.4}><div>Cuidar <span className="text-health-300">melhor.</span></div></R>
          <R d={0.5}><div>Organizar <span className="text-tech-300">melhor.</span></div></R>
          <R d={0.6}><div>Evoluir <span className="text-gold-300">sempre.</span></div></R>
        </div>
        <R d={0.75}>
          <p className="mt-8 max-w-[560px] font-body text-[19px] leading-relaxed text-white/60">
            Um sistema contínuo de cuidado, prevenção, gestão e evolução para instituições de ensino.
          </p>
        </R>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 02 — POR QUE EXISTE                                                */
/* ================================================================== */
const cluster = [
  { t: "Saúde", x: 20, y: 18, c: "#52e0b1" },
  { t: "Segurança", x: 168, y: 78, c: "#59adff" },
  { t: "Primeiros socorros", x: 30, y: 158, c: "#e5c983" },
  { t: "Colaboradores", x: 226, y: 150, c: "#52e0b1" },
  { t: "Processos", x: 66, y: 264, c: "#59adff" },
  { t: "Documentos", x: 238, y: 238, c: "#e5c983" },
  { t: "Treinamentos", x: 42, y: 372, c: "#52e0b1" },
  { t: "Famílias", x: 218, y: 322, c: "#59adff" },
  { t: "Prevenção", x: 130, y: 442, c: "#e5c983" },
];

export function S02Why() {
  const words: [string, typeof HeartHandshake, string][] = [
    ["Cuidar", HeartHandshake, "text-health-600 border-health-500/40"],
    ["Organizar", ClipboardList, "text-tech-600 border-tech-500/40"],
    ["Acompanhar", Gauge, "text-navy-700 border-navy-500/40"],
    ["Evoluir", TrendingUp, "text-gold-600 border-gold-500/50"],
  ];
  return (
    <Slide idx={1} section="Por que existe" tone="light" pad="px-[84px] pt-[124px]">
      <div className="flex h-full gap-10">
        {/* left column */}
        <div className="flex w-[46%] flex-col">
          <R d={0}><Eyebrow dark={false} className="mb-4">O ponto de partida</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[54px] font-bold leading-[1.06] tracking-[-0.015em] text-ink-900">
              A escola já cuida de muitas coisas.
              <span className="block bg-gradient-to-r from-tech-600 to-health-600 bg-clip-text text-transparent">
                Nosso papel é conectar tudo isso.
              </span>
            </h2>
          </R>
          <R d={0.18}>
            <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-ink-500">
              Saúde, segurança, colaboradores, primeiros socorros, documentos, treinamentos e famílias muitas vezes acontecem
              separadamente. O Escola 360° transforma essas ações em um <strong className="font-semibold text-ink-900">sistema integrado e contínuo</strong>.
            </p>
          </R>
          <div className="mt-auto">
            <div className="grid grid-cols-2 gap-3">
              {words.map(([w, Icon, cls], i) => (
                <R key={w} d={0.28 + i * 0.08}>
                  <div className={cx("flex items-center gap-3 rounded-2xl border bg-white/70 px-5 py-3.5 backdrop-blur-sm", cls.split(" ")[1])}>
                    <Icon className={cx("h-5 w-5", cls.split(" ")[0])} strokeWidth={2} />
                    <span className={cx("font-display text-[30px] font-extrabold uppercase tracking-[0.02em]", cls.split(" ")[0])}>{w}</span>
                  </div>
                </R>
              ))}
            </div>
            <R d={0.65}>
              <p className="mt-6 max-w-[600px] border-l-2 border-gold-500/70 pl-5 font-serif text-[21px] italic leading-snug text-ink-700">
                &ldquo;Não queremos criar mais uma obrigação. Queremos facilitar aquilo que a escola já precisa fazer.&rdquo;
              </p>
            </R>
          </div>
        </div>

        {/* right — convergence diagram */}
        <div className="relative flex-1">
          <R d={0.2} className="h-full">
            <div className="dotgrid-ink relative h-full overflow-hidden rounded-[36px] border border-navy-700/10 bg-white/60 shadow-[0_30px_80px_-30px_rgba(14,38,68,0.25)] backdrop-blur-sm">
              <div className="absolute left-8 top-7 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-500/80">
                Rotina da escola
              </div>
              <svg className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="conv" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#59adff" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2cc795" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                {cluster.map((c, i) => {
                  const x0 = c.x + 96, y0 = c.y * 1.3 + 56;
                  const x1 = 452, y1 = 388;
                  return (
                    <motion.path
                      key={c.t}
                      d={`M ${x0} ${y0} C ${x0 + 150} ${y0}, ${x1 - 150} ${y1}, ${x1} ${y1}`}
                      fill="none"
                      stroke="url(#conv)"
                      strokeWidth="1.6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.09, duration: 0.9, ease: EASE }}
                    />
                  );
                })}
              </svg>
              {cluster.map((c, i) => (
                <motion.div
                  key={c.t}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.06, duration: 0.5, ease: EASE }}
                  className="absolute flex items-center gap-2 rounded-full border border-navy-700/10 bg-white px-4 py-2.5 text-[14px] font-medium text-ink-700 shadow-[0_6px_18px_rgba(14,38,68,0.10)]"
                  style={{ left: c.x, top: c.y * 1.3 + 34 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.c }} />
                  {c.t}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.25, duration: 0.7, ease: EASE }}
                className="absolute left-[452px] top-1/2 w-[240px] -translate-y-1/2"
              >
                <div className="anim-pulse-soft absolute -inset-3 rounded-[26px] bg-health-400/20 blur-xl" />
                <div className="relative flex flex-col items-center gap-2.5 rounded-[22px] bg-gradient-to-br from-navy-800 to-tech-600 px-5 py-6 text-center shadow-[0_20px_50px_-12px_rgba(30,114,210,0.5)]">
                  <Sparkles className="h-5 w-5 text-health-300" />
                  <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-tech-300">Escola 360°</div>
                  <div className="font-display text-[19px] font-bold leading-tight text-white">Sistema integrado e contínuo</div>
                </div>
              </motion.div>
            </div>
          </R>
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 03 — PARCERIA, NÃO FISCALIZAÇÃO                                    */
/* ================================================================== */
export function S03Partnership() {
  const steps = [
    {
      n: "01",
      icon: Ear,
      t: "Escutamos",
      d: "Conhecemos a estrutura, a equipe, a rotina, as necessidades — e aquilo que já funciona bem.",
      delay: 0.2,
    },
    {
      n: "02",
      icon: Handshake,
      t: "Construímos",
      d: "Transformamos necessidades em ações possíveis para aquela realidade.",
      delay: 0.32,
    },
    {
      n: "03",
      icon: Activity,
      t: "Acompanhamos",
      d: "Medimos, ajustamos e demonstramos evolução.",
      delay: 0.44,
    },
  ];
  return (
    <Slide idx={2} section="Uma parceria" tone="dark" pad="px-[84px] pt-[136px]" className="flex flex-col">
      <R d={0}><Eyebrow className="mb-4">Nossa postura</Eyebrow></R>
      <R d={0.08}>
        <h2 className="font-display text-[56px] font-bold leading-[1.05] tracking-[-0.015em]">
          Primeiro conhecemos.
          <span className="bg-gradient-to-r from-health-300 to-tech-300 bg-clip-text text-transparent"> Depois construímos juntos.</span>
        </h2>
      </R>

      <div className="mt-14 flex items-stretch gap-0">
        {steps.map((s, i) => (
          <div key={s.t} className="flex flex-1 items-stretch">
            <R d={s.delay} className="flex-1">
              <div className="group relative h-full rounded-[28px] border border-white/10 bg-white/[0.045] p-8 backdrop-blur-sm transition-colors duration-500 hover:border-tech-400/40 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <IconBubble icon={s.icon} className="border-tech-400/25 bg-tech-500/10" iconClass="text-tech-300" />
                  <span className="font-mono text-[13px] tracking-[0.3em] text-white/25">{s.n}</span>
                </div>
                <h3 className="mt-7 font-display text-[30px] font-bold uppercase tracking-[0.03em]">{s.t}</h3>
                <p className="mt-3 text-[16.5px] leading-relaxed text-white/55">{s.d}</p>
                <div className="mt-6 h-px bg-gradient-to-r from-tech-400/50 to-transparent" />
              </div>
            </R>
            {i < steps.length - 1 && (
              <R d={s.delay + 0.08} y={0}>
                <div className="flex h-full items-center px-3">
                  <svg width="34" height="18" viewBox="0 0 34 18" className="text-health-400/60">
                    <path d="M0 9 H26 M20 2 L28 9 L20 16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="1 5" />
                  </svg>
                </div>
              </R>
            )}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-12">
        <R d={0.6}>
          <p className="font-display text-[30px] font-medium text-white/35">
            Não chegamos para <span className="line-through decoration-health-400/60 decoration-[3px]">procurar erros</span>.
          </p>
        </R>
        <R d={0.7}>
          <p className="mt-2 max-w-[1240px] font-display text-[42px] font-semibold leading-[1.15]">
            Chegamos para <span className="text-health-300">fortalecer o que já funciona</span> e ajudar a
            melhorar <span className="text-gold-300">aquilo que pode evoluir.</span>
          </p>
        </R>
      </div>
    </Slide>
  );
}
