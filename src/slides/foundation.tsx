import { motion } from "framer-motion";
import {
  Stethoscope, Brain, Database, ShieldCheck, Gauge, Zap, BadgeCheck, TrendingUp,
  Users, GraduationCap, ClipboardCheck, Cpu,
} from "lucide-react";
import { Slide, R, EASE, Eyebrow, cx } from "./ui";

/* ================================================================== */
/* 04 — NOSSA BASE SÓLIDA                                             */
/* ================================================================== */
export function S04Foundations() {
  const pillars = [
    {
      icon: Stethoscope,
      tint: "text-health-600",
      ring: "border-health-500/30 bg-health-500/10",
      bar: "from-health-500 to-tech-500",
      title: "Saúde, Promoção e Estratégia",
      items: [
        "Enfermagem",
        "Mestrado em Promoção da Saúde",
        "Experiência entre saúde e educação",
        "Programas de saúde na escola com Itapecerica da Serra, durante o mestrado",
        "MBA Executivo Smart Health — Inovação em Saúde",
        "MBA em Administração Pública e Cidades Inteligentes",
        "MBA em Negócios Exteriores",
      ],
      quote: "Saúde que ultrapassa o cuidado individual e se transforma em estratégia para instituições, territórios e cidades.",
    },
    {
      icon: Brain,
      tint: "text-gold-600",
      ring: "border-gold-500/30 bg-gold-400/10",
      bar: "from-gold-400 to-gold-600",
      title: "Saúde Mental, Psicanálise e Cultura",
      items: [
        "Psicanálise",
        "Saúde emocional",
        "Riscos psicossociais",
        "Escuta individual",
        "Trabalho coletivo",
        "Relações institucionais",
        "Cultura organizacional",
      ],
      quote: "Cuidar da pessoa sem esquecer do ambiente onde ela trabalha.",
    },
    {
      icon: Database,
      tint: "text-tech-600",
      ring: "border-tech-500/30 bg-tech-500/10",
      bar: "from-tech-500 to-navy-600",
      title: "Ciência de Dados, Tecnologia e Inovação",
      items: [
        "Ciência de Dados",
        "Tecnologia da Informação",
        "Desenvolvimento de sistemas",
        "Automação",
        "Indicadores",
        "Painéis executivos",
        "Inteligência para a decisão",
      ],
      quote: "Transformar informações da rotina em inteligência para gestão.",
    },
  ];
  return (
    <Slide idx={3} section="Nossa base" tone="light" pad="px-[84px] pt-[132px]">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-4">Quem constrói o programa</Eyebrow></R>
          <R d={0.08}>
            <h2 className="max-w-[980px] font-display text-[52px] font-bold leading-[1.07] tracking-[-0.015em] text-ink-900">
              Diferentes conhecimentos para enxergar
              <span className="bg-gradient-to-r from-health-600 to-tech-600 bg-clip-text text-transparent"> a escola por inteiro.</span>
            </h2>
          </R>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-6">
        {pillars.map((p, i) => (
          <R key={p.title} d={0.18 + i * 0.1}>
            <div className="flex h-[560px] flex-col rounded-[28px] border border-navy-700/10 bg-white/75 p-7 shadow-[0_24px_60px_-30px_rgba(14,38,68,0.30)] backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className={cx("grid h-12 w-12 place-items-center rounded-2xl border", p.ring)}>
                  <p.icon className={cx("h-[22px] w-[22px]", p.tint)} strokeWidth={1.9} />
                </div>
                <h3 className="font-display text-[20px] font-bold leading-tight text-ink-900">{p.title}</h3>
              </div>
              <div className={cx("mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r", p.bar)} />
              <ul className="mt-5 space-y-2.5">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink-700">
                    <span className={cx("mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full", p.tint.replace("text-", "bg-"))} />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-navy-700/10 pt-4 font-serif text-[16px] italic leading-snug text-ink-500">
                &ldquo;{p.quote}&rdquo;
              </p>
            </div>
          </R>
        ))}
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 05 — O MÉTODO (ciclo contínuo)                                     */
/* ================================================================== */
const nodes = [
  { label: "Prevenir", icon: ShieldCheck, ang: -90, color: "#59adff", desc: "Identificar riscos e oportunidades." },
  { label: "Medir", icon: Gauge, ang: -18, color: "#8ec9ff", desc: "Transformar percepções em informações." },
  { label: "Agir", icon: Zap, ang: 54, color: "#52e0b1", desc: "Criar e executar planos." },
  { label: "Comprovar", icon: BadgeCheck, ang: 126, color: "#e5c983", desc: "Registrar aquilo que foi realizado." },
  { label: "Evoluir", icon: TrendingUp, ang: 198, color: "#8df0cf", desc: "Reavaliar e continuar melhorando." },
];

const polar = (cx0: number, cy0: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [cx0 + r * Math.cos(a), cy0 + r * Math.sin(a)];
};

export function S05Method() {
  const C = 290, RR = 202, NODE = 116;
  return (
    <Slide idx={4} section="O método" tone="dark" pad="px-[84px] pt-[124px]">
      <div className="flex items-start justify-between">
        <div>
          <R d={0}><Eyebrow className="mb-4">Como funciona</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[54px] font-bold tracking-[-0.015em]">
              Um ciclo <span className="bg-gradient-to-r from-tech-300 to-health-300 bg-clip-text text-transparent">contínuo</span> de melhoria.
            </h2>
          </R>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-16">
        {/* cycle diagram */}
        <R d={0.2} y={0}>
          <div className="relative ml-6 h-[580px] w-[580px]">
            {/* rotating dashed ring */}
            <div className="anim-spin-slower absolute inset-0">
              <svg viewBox="0 0 580 580" className="h-full w-full">
                <circle cx={C} cy={C} r={RR + 42} fill="none" stroke="rgba(142,201,255,0.18)" strokeWidth="1.4" strokeDasharray="2 10" />
              </svg>
            </div>
            <svg viewBox="0 0 580 580" className="absolute inset-0 h-full w-full">
              <circle cx={C} cy={C} r={RR} fill="none" stroke="rgba(142,201,255,0.10)" strokeWidth="1" />
              {nodes.map((n, i) => {
                const next = nodes[(i + 1) % nodes.length];
                const span = ((next.ang - n.ang + 360) % 360) || 72;
                const a1 = n.ang + 18, a2 = n.ang + span - 18;
                const [x1, y1] = polar(C, C, RR, a1);
                const [x2, y2] = polar(C, C, RR, a2);
                return (
                  <g key={n.label}>
                    <motion.path
                      d={`M ${x1} ${y1} A ${RR} ${RR} 0 0 1 ${x2} ${y2}`}
                      fill="none"
                      stroke={n.color}
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.5 + i * 0.15, duration: 0.7, ease: EASE }}
                    />
                    <motion.circle
                      cx={x2} cy={y2} r="3.4" fill={n.color}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 + i * 0.15, duration: 0.4 }}
                    />
                  </g>
                );
              })}
            </svg>
            {/* center label */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-display text-[26px] font-extrabold tracking-tight">
                Escola <span className="bg-gradient-to-r from-tech-300 to-health-300 bg-clip-text text-transparent">360°</span>
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">ciclo contínuo</div>
            </div>
            {/* nodes */}
            {nodes.map((n, i) => {
              const [x, y] = polar(C, C, RR, n.ang);
              return (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.45 + i * 0.15, duration: 0.55, ease: EASE }}
                  className="absolute flex flex-col items-center justify-center rounded-full border bg-navy-900/90 backdrop-blur-sm"
                  style={{
                    left: x - NODE / 2, top: y - NODE / 2, width: NODE, height: NODE,
                    borderColor: `${n.color}55`,
                    boxShadow: `0 0 40px ${n.color}22, inset 0 0 30px ${n.color}14`,
                  }}
                >
                  <n.icon className="h-6 w-6" style={{ color: n.color }} strokeWidth={2} />
                  <span className="mt-1.5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-white">{n.label}</span>
                </motion.div>
              );
            })}
          </div>
        </R>

        {/* legend */}
        <div className="flex-1 space-y-3">
          {nodes.map((n, i) => (
            <R key={n.label} d={0.5 + i * 0.09}>
              <div className="flex items-center gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-6 py-[15px] backdrop-blur-sm">
                <span className="font-mono text-[12px] tracking-[0.2em]" style={{ color: n.color }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-8 w-px" style={{ background: `${n.color}44` }} />
                <span className="w-[150px] font-display text-[21px] font-bold uppercase tracking-[0.04em]">{n.label}</span>
                <span className="text-[15.5px] text-white/55">{n.desc}</span>
              </div>
            </R>
          ))}
          <R d={1}>
            <p className="mt-5 border-l-2 border-gold-400/70 pl-5 font-serif text-[20px] italic leading-snug text-white/70">
              &ldquo;A escola não precisa resolver tudo de uma vez. Precisa saber qual é o próximo passo.&rdquo;
            </p>
          </R>
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 06 — OLHAR 360°                                                    */
/* ================================================================== */
export function S06Scope() {
  const blocks = [
    {
      icon: Users, tint: "text-health-600", ring: "border-health-500/30 bg-health-500/10", dot: "bg-health-500",
      title: "Colaboradores",
      chips: ["Saúde mental", "Riscos psicossociais", "Ergonomia", "Bem-estar", "Organização do trabalho", "Cultura institucional"],
    },
    {
      icon: GraduationCap, tint: "text-tech-600", ring: "border-tech-500/30 bg-tech-500/10", dot: "bg-tech-500",
      title: "Alunos",
      chips: ["Primeiros socorros", "Doenças e viroses", "Prevenção", "Promoção da saúde"],
    },
    {
      icon: ClipboardCheck, tint: "text-gold-600", ring: "border-gold-500/30 bg-gold-400/10", dot: "bg-gold-500",
      title: "Ambiente e Processos",
      chips: ["Biossegurança", "Higiene", "Segurança", "Procedimentos", "POPs", "Fluxos", "Organização"],
    },
    {
      icon: Cpu, tint: "text-navy-700", ring: "border-navy-500/30 bg-navy-500/10", dot: "bg-navy-600",
      title: "Gestão e Tecnologia",
      chips: ["Indicadores", "Planos de ação", "Evidências", "Capacitações", "Alertas", "Automação", "Acompanhamento"],
    },
  ];
  return (
    <Slide idx={5} section="Olhar 360°" tone="light" pad="px-[84px] pt-[130px]">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-4">O que observamos</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[52px] font-bold tracking-[-0.015em] text-ink-900">
              Um olhar <span className="bg-gradient-to-r from-tech-600 to-health-600 bg-clip-text text-transparent">360°</span> sobre a instituição.
            </h2>
          </R>
        </div>
        <R d={0.15}>
          <p className="max-w-[380px] pb-2 text-right text-[16px] leading-relaxed text-ink-500">
            Quatro frentes conectadas em um único sistema de acompanhamento.
          </p>
        </R>
      </div>

      <div className="relative mt-8">
        <div className="grid grid-cols-2 gap-5">
          {blocks.map((b, i) => (
            <R key={b.title} d={0.2 + i * 0.08}>
              <div className="h-[262px] rounded-[26px] border border-navy-700/10 bg-white/75 p-6 shadow-[0_20px_50px_-28px_rgba(14,38,68,0.3)] backdrop-blur-sm">
                <div className="flex items-center gap-3.5">
                  <div className={cx("grid h-11 w-11 place-items-center rounded-xl border", b.ring)}>
                    <b.icon className={cx("h-5 w-5", b.tint)} strokeWidth={1.9} />
                  </div>
                  <h3 className="font-display text-[22px] font-bold uppercase tracking-[0.02em] text-ink-900">{b.title}</h3>
                </div>
                <div className="mt-4 flex max-w-[520px] flex-wrap gap-x-2 gap-y-2">
                  {b.chips.map((c, j) => (
                    <span key={c} className="flex items-center gap-2 text-[14px] text-ink-500">
                      <span className={cx("h-1 w-1 rounded-full", b.dot)} />
                      {c}
                      {j < b.chips.length - 1 && <span className="ml-0.5 text-ink-500/30" />}
                    </span>
                  ))}
                </div>
              </div>
            </R>
          ))}
        </div>

        {/* center core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65, duration: 0.7, ease: EASE }}
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative grid h-[228px] w-[228px] place-items-center">
            <div className="anim-spin-slower absolute inset-0 rounded-full border border-dashed border-tech-500/50" />
            <div className="absolute inset-[10px] rounded-full bg-gradient-to-br from-navy-800 via-navy-700 to-tech-600 shadow-[0_30px_70px_-20px_rgba(20,51,92,0.65)]" />
            <div className="relative text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.34em] text-tech-300">O centro</div>
              <div className="mt-2 font-display text-[21px] font-extrabold leading-[1.35] text-white">
                Pessoas <span className="text-health-300">+</span>
                <br />Processos <span className="text-health-300">+</span>
                <br />Dados
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Slide>
  );
}
