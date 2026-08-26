import { motion } from "framer-motion";
import {
  AlertTriangle, ListChecks, UserCheck, CalendarClock, Zap, BadgeCheck, Activity, RefreshCcw,
  Gauge, Award, Bell, History, Syringe, User, ShieldCheck, Sparkles, Medal, Check, MessageCircle,
} from "lucide-react";
import { Slide, R, EASE, Eyebrow, SealBadge, Bar, Sparkline, cx } from "./ui";

/* ================================================================== */
/* 10 — DO PGR À PRÁTICA                                              */
/* ================================================================== */
export function S10Practice() {
  const chain = [
    { icon: AlertTriangle, t: "Risco ou necessidade", c: "#e5c983" },
    { icon: ListChecks, t: "Plano de ação", c: "#59adff" },
    { icon: UserCheck, t: "Responsável", c: "#59adff" },
    { icon: CalendarClock, t: "Prazo", c: "#59adff" },
    { icon: Zap, t: "Execução", c: "#52e0b1" },
    { icon: BadgeCheck, t: "Evidência", c: "#52e0b1" },
    { icon: Activity, t: "Indicador", c: "#8df0cf" },
    { icon: RefreshCcw, t: "Reavaliação", c: "#8df0cf" },
  ];
  const questions = [
    "O que precisava ser feito?",
    "Quem ficou responsável?",
    "Foi executado?",
    "Existe evidência?",
    "O resultado foi acompanhado?",
  ];
  return (
    <Slide idx={9} section="Do PGR à prática" tone="dark" pad="px-[84px] pt-[122px]">
      <R d={0}><Eyebrow className="mb-3">Do documento para a rotina</Eyebrow></R>
      <div className="flex items-end justify-between">
        <R d={0.08}>
          <h2 className="max-w-[860px] font-display text-[48px] font-bold leading-[1.06] tracking-[-0.015em]">
            O que foi identificado precisa se transformar <span className="bg-gradient-to-r from-tech-300 to-health-300 bg-clip-text text-transparent">em ação.</span>
          </h2>
        </R>
      </div>

      <div className="mt-8 flex gap-7">
        {/* action chain */}
        <div className="flex-1">
          <div className="grid grid-cols-4 gap-x-9 gap-y-4">
            {chain.map((s, i) => {
              const row = Math.floor(i / 4);
              const isEndCap = i === 3;
              return (
                <div key={s.t} className="relative" style={row === 1 ? { order: 9 - i } : undefined}>
                  <R d={0.2 + i * 0.07} y={16}>
                    <div
                      className="relative rounded-2xl border bg-white/[0.045] px-4 py-4 backdrop-blur-sm"
                      style={{ borderColor: `${s.c}30` }}
                    >
                      <div className="flex items-center justify-between">
                        <s.icon className="h-5 w-5" style={{ color: s.c }} strokeWidth={2} />
                        <span className="font-mono text-[11px] text-white/25">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <div className="mt-3 font-display text-[16px] font-bold uppercase leading-tight tracking-[0.03em]">{s.t}</div>
                    </div>
                  </R>
                  {/* connectors */}
                  {!isEndCap && i !== 7 && (
                    <motion.svg
                      width="30" height="14" viewBox="0 0 30 14"
                      className={cx("absolute top-1/2 -translate-y-1/2 text-tech-400/60", row === 0 ? "-right-9" : "-left-9 rotate-180")}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.07 }}
                    >
                      <path d="M0 7 H22 M16 1 L23 7 L16 13" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                    </motion.svg>
                  )}
                </div>
              );
            })}
          </div>
          {/* loop note */}
          <R d={0.8}>
            <div className="mt-4 flex items-center gap-3 text-white/40">
              <RefreshCcw className="h-3.5 w-3.5 text-health-400/70" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.28em]">A reavaliação reinicia o ciclo — melhoria contínua</span>
            </div>
          </R>

          <R d={0.9}>
            <p className="mt-7 max-w-[820px] font-display text-[30px] font-semibold leading-[1.25]">
              <span className="text-white/40">Não queremos apenas mostrar o que foi apontado.</span>
              <br />
              Queremos <span className="text-health-300">demonstrar o que foi feito depois.</span>
            </p>
          </R>
          <R d={1}>
            <p className="mt-5 max-w-[760px] border-t border-white/10 pt-4 text-[12.5px] leading-relaxed text-white/35">
              O Escola 360° não substitui o PGR, laudos, documentos legais ou profissionais legalmente responsáveis.
              O programa auxilia a escola a organizar ações, registros, evidências e indicadores do que precisa ser praticado.
            </p>
          </R>
        </div>

        {/* questions */}
        <R d={0.4} className="w-[400px] shrink-0">
          <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold-300">Perguntas que nos guiam</div>
            <div className="mt-5 space-y-3">
              {questions.map((q, i) => (
                <motion.div
                  key={q}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.1, duration: 0.5, ease: EASE }}
                  className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-400/40 font-mono text-[12px] font-semibold text-gold-300">?</span>
                  <span className="text-[16px] font-medium text-white/85">{q}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </R>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 11 — TECNOLOGIA / PAINEL EXECUTIVO                                 */
/* ================================================================== */
export function S11Tech() {
  const feats = [
    { icon: Gauge, t: "Indicadores", d: "Informações importantes reunidas." },
    { icon: ListChecks, t: "Planos de ação", d: "Responsável · prazo · situação · evidência." },
    { icon: Award, t: "Capacitações", d: "Quem fez · quando · quem precisa atualizar." },
    { icon: Bell, t: "Alertas", d: "Prazos · treinamentos · riscos · sazonalidade." },
    { icon: Zap, t: "Interações rápidas", d: "Coletas simples, sem questionários longos." },
    { icon: History, t: "Histórico de evolução", d: "Onde estava · o que foi feito · o que mudou." },
  ];
  const plans = [
    { t: "Ergonomia do refeitório", o: "Ana R.", s: "Em andamento", pct: 70, c: "bg-tech-400", chip: "border-tech-400/40 bg-tech-500/15 text-tech-300" },
    { t: "Revisão dos POPs de higiene", o: "Carlos M.", s: "Quase concluído", pct: 88, c: "bg-health-400", chip: "border-health-400/40 bg-health-500/15 text-health-300" },
    { t: "Conforto térmico das salas", o: "Juliana P.", s: "Iniciado", pct: 32, c: "bg-gold-400", chip: "border-gold-400/40 bg-gold-400/15 text-gold-300" },
  ];
  return (
    <Slide idx={10} section="Tecnologia" tone="dark" pad="px-[84px] pt-[118px]">
      <div className="flex gap-12">
        {/* left */}
        <div className="w-[500px] shrink-0">
          <R d={0}><Eyebrow className="mb-3">Painel executivo</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[44px] font-bold leading-[1.07] tracking-[-0.015em]">
              Tecnologia para facilitar.
              <span className="block text-white/40">Não para criar mais trabalho.</span>
            </h2>
          </R>
          <div className="mt-7 space-y-1">
            {feats.map((f, i) => (
              <R key={f.t} d={0.2 + i * 0.07}>
                <div className="flex items-center gap-4 rounded-xl px-3 py-[9px] transition-colors hover:bg-white/[0.04]">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-tech-400/25 bg-tech-500/10">
                    <f.icon className="h-4 w-4 text-tech-300" strokeWidth={2} />
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="w-[168px] shrink-0 font-display text-[16.5px] font-bold uppercase tracking-[0.02em]">{f.t}</span>
                    <span className="text-[13.5px] text-white/50">{f.d}</span>
                  </div>
                </div>
              </R>
            ))}
          </div>
          <R d={0.75}>
            <p className="mt-7 border-l-2 border-health-400/70 pl-4 font-display text-[22px] font-semibold leading-snug">
              A tecnologia não substitui o cuidado humano.
              <span className="block text-white/45">Ela ajuda a garantir continuidade.</span>
            </p>
          </R>
        </div>

        {/* dashboard mock */}
        <div className="relative flex-1">
          <R d={0.25}>
            <div className="overflow-hidden rounded-[26px] border border-white/10 bg-navy-900/85 shadow-[0_40px_100px_-30px_rgba(2,8,19,0.9)] backdrop-blur-md">
              {/* window bar */}
              <div className="flex items-center gap-3 border-b border-white/[0.07] bg-navy-950/70 px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-health-400/70" />
                <span className="ml-3 font-mono text-[11px] tracking-[0.14em] text-white/40">painel.escola360 / visão executiva</span>
                <span className="ml-auto flex items-center gap-1.5 rounded-full border border-health-400/30 bg-health-500/10 px-2.5 py-1">
                  <span className="anim-pulse-soft h-1.5 w-1.5 rounded-full bg-health-400" />
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-health-300">Ao vivo</span>
                </span>
              </div>

              <div className="p-5">
                {/* stats */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { l: "Colaboradores em cuidado ativo", v: "78%", el: <Sparkline up stroke="#52e0b1" /> },
                    { l: "Cobertura de prontidão", v: "92%", el: <Bar pct={92} tint="bg-tech-400" /> },
                    { l: "Planos em execução", v: "12", el: <Sparkline up stroke="#e5c983" /> },
                  ].map((s, i) => (
                    <motion.div
                      key={s.l}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: EASE }}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4"
                    >
                      <div className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/40">{s.l}</div>
                      <div className="mt-2 flex items-end justify-between">
                        <span className="font-display text-[30px] font-extrabold leading-none text-white">{s.v}</span>
                        {s.el}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3">
                  {/* plans */}
                  <div className="col-span-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/40">Planos de ação</span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-tech-300/80">responsável · prazo · evidência</span>
                    </div>
                    <div className="space-y-3">
                      {plans.map((p, i) => (
                        <motion.div
                          key={p.t}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + i * 0.1, duration: 0.45, ease: EASE }}
                        >
                          <div className="mb-1.5 flex items-center gap-2.5">
                            <span className="text-[13px] font-medium text-white/85">{p.t}</span>
                            <span className="text-[11px] text-white/35">{p.o}</span>
                            <span className={cx("ml-auto rounded-full border px-2 py-[2px] text-[10px] font-medium", p.chip)}>{p.s}</span>
                          </div>
                          <Bar pct={p.pct} tint={p.c} />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* alerts */}
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="mb-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/40">Alertas</div>
                    <div className="space-y-2.5">
                      {[
                        { icon: Bell, c: "text-tech-300 bg-tech-500/15", t: "Revisão de treinamento em 9 dias" },
                        { icon: Syringe, c: "text-health-300 bg-health-500/15", t: "Sazonalidade: viroses de outono" },
                        { icon: User, c: "text-gold-300 bg-gold-400/15", t: "2 acolhimentos aguardando retorno" },
                      ].map((a, i) => (
                        <motion.div
                          key={a.t}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.1, duration: 0.45, ease: EASE }}
                          className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5"
                        >
                          <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-lg", a.c)}>
                            <a.icon className="h-3 w-3" strokeWidth={2.2} />
                          </span>
                          <span className="text-[12px] leading-snug text-white/75">{a.t}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* evolution chart */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5, ease: EASE }}
                  className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/40">Evolução do Índice 360°</span>
                    <span className="rounded-full border border-health-400/30 bg-health-500/10 px-2.5 py-[3px] font-mono text-[10px] text-health-300">58 → 84 · +26 em 8 meses</span>
                  </div>
                  <svg viewBox="0 0 620 74" className="h-[74px] w-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#52e0b1" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#52e0b1" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,60 62,54 124,56 186,44 248,48 310,34 372,37 434,25 496,27 558,14 620,10 L620,74 L0,74 Z" fill="url(#area)" />
                    <motion.path
                      d="M0,60 62,54 124,56 186,44 248,48 310,34 372,37 434,25 496,27 558,14 620,10"
                      fill="none" stroke="#52e0b1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1.4, ease: EASE }}
                    />
                  </svg>
                </motion.div>
              </div>
            </div>
          </R>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6, ease: EASE }}
            className="anim-drift-a absolute -right-4 -top-6"
          >
            <div className="flex items-center gap-2 rounded-xl border border-health-400/40 bg-navy-900/90 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
              <Check className="h-3.5 w-3.5 text-health-300" strokeWidth={2.5} />
              <span className="text-[12px] font-medium text-white/85">Evidência anexada</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6, ease: EASE }}
            className="anim-drift-b absolute -bottom-5 left-8"
          >
            <div className="flex items-center gap-2 rounded-xl border border-tech-400/40 bg-navy-900/90 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
              <MessageCircle className="h-3.5 w-3.5 text-tech-300" strokeWidth={2.2} />
              <span className="text-[12px] font-medium text-white/85">Alerta preventivo enviado às famílias</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================== */
/* 12 — ACREDITAÇÃO                                                   */
/* ================================================================== */
export function S12Accreditation() {
  const tiers = [
    {
      icon: ShieldCheck, tint: "slate" as const, level: "Nível 1", name: "Essencial",
      mantra: "Identifica · Organiza · Protege",
      desc: "Base estruturada de prevenção, riscos psicossociais, primeiros socorros, segurança e processos essenciais.",
      h: "h-[400px]", dark: false,
    },
    {
      icon: Gauge, tint: "tech" as const, level: "Nível 2", name: "Avançado",
      mantra: "Monitora · Intervém · Melhora",
      desc: "A escola acompanha indicadores, executa planos de ação e demonstra evolução.",
      h: "h-[460px]", dark: false,
    },
    {
      icon: Sparkles, tint: "gold" as const, level: "Nível 3", name: "Excelência",
      mantra: "Integra · Mede · Evolui",
      desc: "Saúde, pessoas, processos e tecnologia funcionando de forma integrada.",
      h: "h-[520px]", dark: true,
    },
  ];
  return (
    <Slide idx={11} section="Acreditação" tone="light" pad="px-[84px] pb-[70px] pt-[118px]" className="flex flex-col">
      <div className="flex items-end justify-between">
        <div>
          <R d={0}><Eyebrow dark={false} className="mb-3">Acreditação Escola 360°</Eyebrow></R>
          <R d={0.08}>
            <h2 className="font-display text-[46px] font-bold leading-[1.06] tracking-[-0.015em] text-ink-900">
              Reconhecer conquistas. <span className="bg-gradient-to-r from-tech-600 to-gold-600 bg-clip-text text-transparent">Estimular novos passos.</span>
            </h2>
          </R>
        </div>
        <R d={0.2}>
          <div className="flex max-w-[400px] items-start gap-3 rounded-2xl border border-navy-700/10 bg-white/70 px-5 py-4">
            <Medal className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" strokeWidth={2} />
            <p className="text-[14px] leading-snug text-ink-700">
              As conquistas também podem fortalecer a <strong>comunicação institucional</strong> da escola e o relacionamento com as famílias.
            </p>
          </div>
        </R>
      </div>

      <div className="relative mt-8 flex items-end justify-center gap-7">
        <svg className="absolute bottom-[40px] left-[8%] right-[8%] top-0 h-[80%] w-[84%]" preserveAspectRatio="none" viewBox="0 0 1000 300">
          <motion.path
            d="M 60 260 C 300 260, 320 160, 500 150 C 680 140, 700 46, 940 34"
            fill="none" stroke="rgba(30,114,210,0.30)" strokeWidth="2" strokeDasharray="4 8"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
          />
        </svg>
        {tiers.map((t, i) => (
          <R key={t.level} d={0.25 + i * 0.12} className="relative">
            <div
              className={cx(
                "flex w-[408px] flex-col items-center rounded-[28px] border px-7 pb-8 pt-9 text-center",
                t.h,
                t.dark
                  ? "border-gold-400/40 bg-gradient-to-b from-navy-800 to-navy-900 shadow-[0_40px_90px_-30px_rgba(6,20,39,0.7)]"
                  : "border-navy-700/10 bg-white/80 shadow-[0_26px_60px_-30px_rgba(14,38,68,0.32)] backdrop-blur-sm"
              )}
            >
              <SealBadge icon={t.icon} tint={t.tint} size={96} />
              <div className={cx("mt-5 font-mono text-[11px] uppercase tracking-[0.34em]", t.dark ? "text-gold-300" : "text-ink-500")}>{t.level}</div>
              <h3 className={cx("mt-1.5 font-display text-[30px] font-extrabold uppercase tracking-[0.03em]", t.dark ? "text-white" : "text-ink-900")}>{t.name}</h3>
              <div className={cx(
                "mt-3 rounded-full border px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em]",
                t.dark ? "border-gold-400/40 bg-gold-400/10 text-gold-300" : "border-tech-500/30 bg-tech-500/[0.07] text-tech-600"
              )}>
                {t.mantra}
              </div>
              <p className={cx("mt-4 text-[14px] leading-snug", t.dark ? "text-white/60" : "text-ink-500")}>{t.desc}</p>
            </div>
          </R>
        ))}
      </div>

      <R d={0.75}>
        <p className="mt-auto pt-6 text-center font-display text-[26px] font-semibold text-ink-900">
          Não é apenas conquistar um selo. <span className="text-gold-600">É continuar merecendo aquilo que ele representa.</span>
        </p>
      </R>
    </Slide>
  );
}
